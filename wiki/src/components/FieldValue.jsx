// Rendu d’une valeur de champ selon son type (texte, liste, couleurs, images).
export default function FieldValue({ field, value }) {
  switch (field.type) {
    case 'list':
      // Un texte saisi à la place d’une liste reste lisible tel quel.
      if (!Array.isArray(value)) return value
      return (
        <div className="tags">
          {value.map((v, i) => <span key={`${i}-${v}`} className="tag">{v}</span>)}
        </div>
      )
    case 'color':
      return (
        <div className="swatches">
          {value.map((c, i) => <span key={`${i}-${c}`} className="swatch" style={{ background: c }} title={c} />)}
        </div>
      )
    case 'image':
      return <img className="field-image" src={value} alt={field.label} loading="lazy" decoding="async" />
    case 'gallery':
      return (
        <div className="gallery-strip">
          {value.map((src, i) => (
            <img key={`${i}-${src}`} src={src} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
      )
    default:
      return value
  }
}
