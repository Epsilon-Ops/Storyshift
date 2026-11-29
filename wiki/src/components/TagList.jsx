export default function TagList({ title, items }) {
  if (!items.length) return null
  return (
    <div className="tag-block">
      <h3>{title}</h3>
      <div className="tags">
        {items.map((item, i) => (
          <span key={`${i}-${item}`} className="tag">{item}</span>
        ))}
      </div>
    </div>
  )
}
