// Case d’information : libellé + valeur (utilisée dans les fiches).
export default function Fact({ label, value }) {
  return (
    <div className="fact">
      <span>{label}</span>
      <strong>{value ?? '—'}</strong>
    </div>
  )
}
