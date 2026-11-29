// Sélecteur à boutons en losange. Un seul bouton est « pressé » à la fois (aria-pressed).
export default function Tabs({ items, value, onChange, label, variant = 'tabs' }) {
  return (
    <nav className={`seg seg--${variant}`} aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          className={item.id === value ? 'is-on' : ''}
          aria-pressed={item.id === value}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}
