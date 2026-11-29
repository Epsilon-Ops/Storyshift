// Panneau « facette » : fond dégradé et coins coupés en diagonale.
export default function Panel({ title, meta, accent = false, className = '', children }) {
  return (
    <section className={`facet ${accent ? 'facet--accent' : ''} ${className}`}>
      {(title || meta) && (
        <header className="facet__head">
          {title && <h2>{title}</h2>}
          {meta && <span className="facet__meta">{meta}</span>}
        </header>
      )}
      {children}
    </section>
  )
}
