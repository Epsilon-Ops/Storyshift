
from __future__ import annotations

import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET

from pathlib import Path
from typing import Optional


# ---------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------

ATTRIBUTE_MAP = {
    "fill-rule": "fillRule",
    "clip-rule": "clipRule",
    "stroke-width": "strokeWidth",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "stroke-miterlimit": "strokeMiterlimit",
    "stroke-dasharray": "strokeDasharray",
    "stroke-dashoffset": "strokeDashoffset",
    "fill-opacity": "fillOpacity",
    "stroke-opacity": "strokeOpacity",
    "clip-path": "clipPath",
    "class": "className",
    "xml:space": "xmlSpace",
    "xlink:href": "xlinkHref",
}

IGNORED_ATTRIBUTES = {
    "xmlns",
    "xmlns:xlink",
    "version",
    "id",
    "style",
}

IGNORED_ELEMENTS = {
    "metadata",
    "title",
    "desc",
}

DEFAULT_VIEWBOX = "0 0 24 24"

# Precompiled regexes
KEBAB_CASE_RE = re.compile(r"-([a-z])")
INVALID_IDENTIFIER_RE = re.compile(r"\W")


# ---------------------------------------------------------------------
# Utilities
# ---------------------------------------------------------------------

def clean_tag(tag: str) -> str:
    """Remove XML namespace from a tag."""
    return tag.rsplit("}", 1)[-1]


def clean_attribute(name: str) -> str:
    """Normalize SVG attribute names."""
    name = name.rsplit("}", 1)[-1]

    # ElementTree expands xlink namespace into its URI.
    if name == "href":
        return name

    return ATTRIBUTE_MAP.get(name, name)


def camel_case(value: str) -> str:
    """Convert CSS kebab-case to camelCase."""
    if value.startswith("--"):
        return value

    return KEBAB_CASE_RE.sub(
        lambda match: match.group(1).upper(),
        value,
    )


def format_value(value: str) -> str:
    """Safely serialize strings as JavaScript literals."""
    return json.dumps(value, ensure_ascii=False)


def convert_style(value: str) -> dict[str, str]:
    """Convert inline CSS declarations to React style properties."""
    styles = {}

    for declaration in value.split(";"):
        key, separator, val = declaration.partition(":")

        if not separator:
            continue

        key = key.strip()
        val = val.strip()

        if not key:
            continue

        styles[camel_case(key)] = val

    return styles


# ---------------------------------------------------------------------
# Attribute conversion
# ---------------------------------------------------------------------

def format_attributes(
    attributes: dict[str, str],
    indent: int,
) -> str:
    """Generate a JavaScript object containing SVG attributes."""

    prefix = " " * (indent + 2)
    lines = ["{"]

    for original_key, value in attributes.items():

        key = clean_attribute(original_key)

        if key in IGNORED_ATTRIBUTES:
            continue

        if original_key == "style":
            styles = convert_style(value)

            if not styles:
                continue

            style_string = ", ".join(
                f"{key}: {format_value(val)}"
                for key, val in styles.items()
            )

            lines.append(
                f"{prefix}style: {{{style_string}}},"
            )

        else:
            # Preserve the original value.
            lines.append(
                f"{prefix}{key}: {format_value(value)},"
            )

    if len(lines) == 1:
        return "{}"

    lines.append(" " * indent + "}")

    return "\n".join(lines)


# ---------------------------------------------------------------------
# Element conversion
# ---------------------------------------------------------------------

def convert_element(
    element: ET.Element,
    indent: int = 4,
    remove_empty_groups: bool = True,
) -> Optional[str]:
    """Recursively convert an SVG element to h() syntax."""

    tag = clean_tag(element.tag)

    if tag in IGNORED_ELEMENTS:
        return None

    attributes = {
        key: value
        for key, value in element.attrib.items()
        if clean_attribute(key) not in IGNORED_ATTRIBUTES
    }

    attr_string = format_attributes(
        attributes,
        indent + 2,
    )

    spaces = " " * indent

    children = []

    for child in element:
        result = convert_element(
            child,
            indent + 2,
            remove_empty_groups,
        )

        if result is not None:
            children.append(result)

        # XML mixed content: preserve child tails.
        if child.tail and child.tail.strip():
            children.append(
                " " * (indent + 2)
                + format_value(child.tail.strip())
            )

    text = (element.text or "").strip()

    if (
        remove_empty_groups
        and tag == "g"
        and not children
        and not text
    ):
        return None

    args = [
        f"h({format_value(tag)}, {attr_string}"
    ]

    args.extend(children)

    if text:
        args.append(format_value(text))

    return (
        spaces
        + ",\n".join(args)
        + ")"
    )


# ---------------------------------------------------------------------
# SVG conversion
# ---------------------------------------------------------------------

def svg_to_jsx(
    svg_content: str,
    component_name: str = "my_icon",
    remove_empty_groups: bool = True,
) -> str:
    """Convert SVG XML into a JavaScript icon component."""

    if not component_name.isidentifier():
        raise ValueError(
            f"Invalid JavaScript component name: {component_name!r}"
        )

    try:
        root = ET.fromstring(svg_content)
    except ET.ParseError as exc:
        raise ValueError(f"Invalid SVG/XML: {exc}") from exc

    if clean_tag(root.tag) != "svg":
        raise ValueError("The root element must be <svg>.")

    view_box = root.attrib.get(
        "viewBox",
        DEFAULT_VIEWBOX,
    )

    children = []

    for child in root:
        result = convert_element(
            child,
            indent=6,
            remove_empty_groups=remove_empty_groups,
        )

        if result is not None:
            children.append(result)

        if child.tail and child.tail.strip():
            children.append(
                " " * 6 + format_value(child.tail.strip())
            )

    content = ",\n".join(children)

    return f"""{component_name}: (props) =>
  h('svg', {{
    ...BASE,
    ...props,
    viewBox: {format_value(view_box)},
    fill: 'currentColor',
    stroke: 'none',
    fillRule: 'evenodd',
    clipRule: 'evenodd',
  }},
{content}
  ),"""


# ---------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------

def main() -> int:

    parser = argparse.ArgumentParser(
        description="Convert SVG files into JavaScript h() components."
    )

    parser.add_argument(
        "input",
        type=Path,
        help="Input SVG file",
    )

    parser.add_argument(
        "component_name",
        nargs="?",
        help="JavaScript component name",
    )

    parser.add_argument(
        "--keep-empty-groups",
        action="store_false",
        dest="remove_empty_groups",
        help="Preserve empty SVG groups",
    )

    args = parser.parse_args()

    if not args.input.is_file():
        parser.error(f"File does not exist: {args.input}")

    component_name = (
        args.component_name
        or INVALID_IDENTIFIER_RE.sub(
            "_",
            args.input.stem,
        )
    )

    try:
        svg_content = args.input.read_text(
            encoding="utf-8-sig"
        )

        result = svg_to_jsx(
            svg_content,
            component_name,
            args.remove_empty_groups,
        )

        print(result)

    except (OSError, ValueError) as exc:
        print(
            f"Error: {exc}",
            file=sys.stderr,
        )
        return 1

    return 0


if __name__ == "__main__":
    sys.exit(main())
