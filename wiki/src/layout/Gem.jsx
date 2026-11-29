// Losange animé : un halo en dégradé qui tourne derrière un cadre en losange.
// Le losange ne tourne pas : seul le dégradé interne se déplace (transform uniquement, peu coûteux).
export default function Gem({ size = 56, halo = true, className = '', children }) {
  return (
    <span className={`gem ${className}`} style={{ '--gem-size': `${size}px` }}>
      {halo && <span className="gem__halo" aria-hidden="true" />}
      <span className="gem__body">{children}</span>
    </span>
  )
}
