// Affiché quand un identifiant d’URL ne correspond à rien.
export default function NotFound({ label, onBack }) {
  return (
    <div className="empty empty--page">
      <p>{label}</p>
      <button className="back" onClick={onBack}>← Retour</button>
    </div>
  )
}
