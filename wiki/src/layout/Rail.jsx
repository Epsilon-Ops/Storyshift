import { SECTIONS } from '../app/router.js'
import Icon from '../components/Icon.jsx'

// Navigation principale : une colonne verticale de losanges (à l’horizontale sur petit écran).
export default function Rail({ current, onSelect }) {
  return (
    <aside className="rail">
      <div className="rail__brand">
        <span className="rail__mark" aria-hidden="true" />
        <span>Storyshift</span>
      </div>

      <nav className="rail__nav" aria-label="Sections">
        {SECTIONS.map((s) => {
          const active = s.slug === current
          return (
            <button
              key={s.slug}
              className={`rail__item ${active ? 'is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelect(s.slug)}
            >
              <span className="gem gem--nav">
                {active && <span className="gem__halo" aria-hidden="true" />}
                <span className="gem__body">
                  <Icon name={s.icon} size={18} />
                </span>
              </span>
              <span className="rail__label">{s.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
