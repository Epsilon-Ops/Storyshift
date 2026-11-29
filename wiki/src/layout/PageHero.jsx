// En-tête de page : surtitre, titre dégradé, sous-titre et grappe de losanges décoratifs.
export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <header className="hero">
      <div className="hero__text">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="hero__title">{title}</h1>
        {subtitle && <p className="hero__subtitle">{subtitle}</p>}
        {children}
      </div>
      <div className="hero__deco" aria-hidden="true">
        <i className="hero__shard hero__shard--a" />
        <i className="hero__shard hero__shard--b" />
        <i className="hero__shard hero__shard--c" />
      </div>
    </header>
  )
}
