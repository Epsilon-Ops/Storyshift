#!/usr/bin/env python3
"""
Loss-conscious SVG -> React-style JS icon converter.

- Keeps SVG path `d` strings verbatim (no trimming/reformatting).
- Squares the viewBox by adding padding only; geometry is never scaled.
- Uses compact `svg(paths)` helper only for simple 24x24 path-only icons.
- Falls back to explicit h('svg', ...) trees for custom viewBoxes or complex SVGs.
- Converts SVG attributes/style to React-compatible property names.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any, Iterable

BASE_VIEWBOX = (0.0, 0.0, 24.0, 24.0)
SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"

ATTR_MAP = {
    "class": "className",
    "for": "htmlFor",
    "tabindex": "tabIndex",
    "stroke-width": "strokeWidth",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "stroke-miterlimit": "strokeMiterlimit",
    "stroke-dasharray": "strokeDasharray",
    "stroke-dashoffset": "strokeDashoffset",
    "fill-rule": "fillRule",
    "clip-rule": "clipRule",
    "clip-path": "clipPath",
    "font-size": "fontSize",
    "font-family": "fontFamily",
    "font-weight": "fontWeight",
    "text-anchor": "textAnchor",
    "dominant-baseline": "dominantBaseline",
    "preserve-aspect-ratio": "preserveAspectRatio",
    "viewbox": "viewBox",
    "xmlns": "xmlns",
    "xmlns:xlink": "xmlnsXlink",
    "xlink:href": "xlinkHref",
    "xml:space": "xmlSpace",
    "xml:lang": "xmlLang",
    "xlink:actuate": "xlinkActuate",
    "xlink:arcrole": "xlinkArcrole",
    "xlink:role": "xlinkRole",
    "xlink:show": "xlinkShow",
    "xlink:title": "xlinkTitle",
    "xlink:type": "xlinkType",
    "x": "x",
    "y": "y",
}

CSS_NAME_MAP = {
    "stroke-width": "strokeWidth",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "stroke-miterlimit": "strokeMiterlimit",
    "stroke-dasharray": "strokeDasharray",
    "stroke-dashoffset": "strokeDashoffset",
    "fill-rule": "fillRule",
    "clip-rule": "clipRule",
    "font-size": "fontSize",
    "font-family": "fontFamily",
    "font-weight": "fontWeight",
    "text-anchor": "textAnchor",
    "dominant-baseline": "dominantBaseline",
    "stop-color": "stopColor",
    "stop-opacity": "stopOpacity",
    "flood-color": "floodColor",
    "flood-opacity": "floodOpacity",
    "marker-end": "markerEnd",
    "marker-start": "markerStart",
    "marker-mid": "markerMid",
    "vector-effect": "vectorEffect",
    "paint-order": "paintOrder",
}

UNITLESS_STYLE_PROPS = {
    "opacity", "fillOpacity", "strokeOpacity", "strokeWidth", "fontWeight",
    "lineHeight", "zIndex", "flex", "flexGrow", "flexShrink", "order",
    "zoom", "stopOpacity", "floodOpacity", "strokeMiterlimit",
}

def local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]

def camel_case(name: str) -> str:
    if name in ATTR_MAP:
        return ATTR_MAP[name]
    if name.startswith("{"):
        namespace, rest = name[1:].split("}", 1)
        if namespace == XLINK_NS:
            return "xlink" + rest[:1].upper() + rest[1:]
        if namespace == "http://www.w3.org/XML/1998/namespace":
            return "xml" + rest[:1].upper() + rest[1:]
        name = rest
    if name.startswith("xlink:"):
        return "xlink" + name.split(":", 1)[1][:1].upper() + name.split(":", 1)[1][1:]
    if name.startswith("xml:"):
        return "xml" + name.split(":", 1)[1][:1].upper() + name.split(":", 1)[1][1:]
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), name)

def js_string(value: str) -> str:
    # JSON string quoting is valid JavaScript string syntax for these strings.
    return json.dumps(value, ensure_ascii=False)

def js_value(value: Any) -> str:
    if isinstance(value, str):
        return js_string(value)
    if value is True:
        return "true"
    if value is False:
        return "false"
    if value is None:
        return "null"
    if isinstance(value, (int, float)):
        return repr(value)
    return js_string(str(value))

def parse_style(style_text: str) -> dict[str, str]:
    """Parse declarations while preserving each value verbatim except surrounding whitespace."""
    result: dict[str, str] = {}
    for declaration in style_text.split(";"):
        if not declaration.strip():
            continue
        if ":" not in declaration:
            continue
        name, value = declaration.split(":", 1)
        name = name.strip()
        value = value.strip()
        key = CSS_NAME_MAP.get(name, camel_case(name))
        result[key] = value
    return result

def format_style(style_text: str) -> str:
    style = parse_style(style_text)
    return "{" + ", ".join(f"{key}: {js_value(value)}" for key, value in style.items()) + "}"

def format_attribute(name: str, value: str) -> tuple[str, str]:
    key = camel_case(name)
    if key == "style":
        return key, format_style(value)
    return key, js_value(value)

def attrs_to_js(attrs: Iterable[tuple[str, str]]) -> str:
    entries = []
    for name, value in attrs:
        key, formatted = format_attribute(name, value)
        entries.append(f"{key}: {formatted}")
    return "{" + ", ".join(entries) + "}"

def parse_viewbox(viewbox: str | None) -> tuple[float, float, float, float] | None:
    if not viewbox:
        return None
    parts = re.split(r"[\s,]+", viewbox.strip())
    if len(parts) != 4:
        return None
    try:
        x, y, width, height = map(float, parts)
    except ValueError:
        return None
    if width <= 0 or height <= 0:
        return None
    return x, y, width, height

def fmt_num(n: float) -> str:
    if abs(n) < 1e-10:
        n = 0.0
    return f"{n:.10f}".rstrip("0").rstrip(".") or "0"

def square_viewbox(viewbox: str | None) -> str:
    parsed = parse_viewbox(viewbox)
    if parsed is None:
        return "0 0 24 24"
    x, y, width, height = parsed
    side = max(width, height)
    # Pad the shorter dimension symmetrically. Keep all original geometry untouched.
    x -= (side - width) / 2.0
    y -= (side - height) / 2.0
    return f"{fmt_num(x)} {fmt_num(y)} {fmt_num(side)} {fmt_num(side)}"

def get_svg_attrs(root: ET.Element) -> list[tuple[str, str]]:
    return list(root.attrib.items())

def is_empty_element(node: ET.Element) -> bool:
    return len(node) == 0 and not (node.text or "").strip() and not node.attrib

def node_to_js(node: ET.Element, indent: int = 0) -> str:
    pad = " " * indent
    tag = local_name(node.tag)
    attrs = attrs_to_js(node.attrib.items())
    children: list[str] = []
    if node.text and node.text.strip():
        children.append(js_string(node.text.strip()))
    for child in list(node):
        # Omit purely empty SVG groups/containers; they have no visual effect.
        if is_empty_element(child):
            continue
        children.append(node_to_js(child, indent + 2))
        if child.tail and child.tail.strip():
            children.append(js_string(child.tail.strip()))
    if children:
        return f"{pad}h({js_string(tag)}, {attrs}, " + ", ".join(children) + ")"
    return f"{pad}h({js_string(tag)}, {attrs})"

def get_path_strings(root: ET.Element) -> list[str]:
    return [child.attrib["d"] for child in list(root) if local_name(child.tag) == "path" and "d" in child.attrib]

def is_compact_eligible(root: ET.Element, squared_viewbox: str) -> bool:
    # Compact helper is only for plain top-level paths and the default 24x24 box.
    parsed = parse_viewbox(squared_viewbox)
    if parsed is None:
        return False
    x, y, w, h = parsed
    if (abs(x) > 1e-9 or abs(y) > 1e-9 or abs(w - 24) > 1e-9 or abs(h - 24) > 1e-9):
        return False
    if root.attrib.get("viewBox", root.attrib.get("viewbox", "0 0 24 24")) != "0 0 24 24":
        return False
    if any(local_name(c.tag) != "path" for c in list(root)):
        return False
    # Compact helper cannot carry per-path attributes, so only paths with d are allowed.
    return all(set(c.attrib.keys()) == {"d"} and not (c.text or "").strip() for c in list(root))

def convert_svg(svg_text: str, export_name: str, compact: bool = True) -> str:
    root = ET.fromstring(svg_text)
    if local_name(root.tag) != "svg":
        raise ValueError("Root element must be <svg>.")
    original_viewbox = root.attrib.get("viewBox", root.attrib.get("viewbox"))
    squared = square_viewbox(original_viewbox)

    if compact and is_compact_eligible(root, squared):
        paths = get_path_strings(root)
        path_array = "[" + ", ".join(js_string(d) for d in paths) + "]"
        return f"{export_name} = svg({path_array});"

    attrs = []
    # Keep root attributes except the viewBox, then insert the squared one.
    for name, value in root.attrib.items():
        key = camel_case(name)
        if key in {"viewBox", "viewbox"}:
            continue
        if key in {"xmlns", "xmlnsXlink"}:
            continue
        k, formatted = format_attribute(name, value)
        attrs.append(f"{k}: {formatted}")
    attrs.append(f"viewBox: {js_string(squared)}")
    root_attrs = "{" + ", ".join(attrs) + "}"

    children = []
    if root.text and root.text.strip():
        children.append(js_string(root.text.strip()))
    for child in list(root):
        if is_empty_element(child):
            continue
        children.append(node_to_js(child, 4))
        if child.tail and child.tail.strip():
            children.append(js_string(child.tail.strip()))
    body = ", ".join(children)
    if body:
        return f"{export_name} = (props) => h('svg', {{ ...BASE, ...props, ...{root_attrs} }}, {body});"
    return f"{export_name} = (props) => h('svg', {{ ...BASE, ...props, ...{root_attrs} }});"

def main() -> None:
    parser = argparse.ArgumentParser(description="Convert SVG into icon-library-style JavaScript.")
    parser.add_argument("input", help="SVG file path")
    parser.add_argument("-o", "--output", help="Output JS file (default: stdout)")
    parser.add_argument("-n", "--name", help="Export variable name (default: derived from filename)")
    parser.add_argument("--no-compact", action="store_true", help="Always output explicit h() component")
    args = parser.parse_args()

    svg_path = Path(args.input)
    try:
        svg_text = svg_path.read_text(encoding="utf-8")
    except OSError as exc:
        print(f"Error reading {svg_path}: {exc}", file=sys.stderr)
        raise SystemExit(1)

    export_name = args.name or re.sub(r"[^A-Za-z0-9_$]", "_", svg_path.stem)
    if not export_name or export_name[0].isdigit():
        export_name = "_" + export_name

    try:
        result = convert_svg(svg_text, export_name, compact=not args.no_compact)
    except (ET.ParseError, ValueError) as exc:
        print(f"Conversion failed: {exc}", file=sys.stderr)
        raise SystemExit(2)

    if args.output:
        Path(args.output).write_text(result + "\n", encoding="utf-8")
    else:
        print(result)

if __name__ == "__main__":
    main()
