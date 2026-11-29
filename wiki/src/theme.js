// Thème selon les couleurs symbole d’un personnage.
//   - paletteVars(colors) : variables CSS d’un thème, à poser sur un élément (style={...}).
//   - applyGlobalTheme(colors) : applique le thème à toute l’application (variables sur <html>).
//   - resetGlobalTheme() : revient au thème par défaut.
// Avec une seule couleur, le thème reste monochrome (accent-2 et accent-3 reprennent la même teinte).

export function paletteVars(colors) {
  if (!colors?.length) return undefined
  const [a, b, c] = colors
  return {
    '--accent': a,
    '--accent-2': b ?? a,
    '--accent-3': c ?? b ?? a,
  }
}

const THEME_KEYS = ['--accent', '--accent-2', '--accent-3']

export function applyGlobalTheme(colors) {
  const root = document.documentElement
  const vars = paletteVars(colors)
  if (!vars) {
    THEME_KEYS.forEach((k) => root.style.removeProperty(k))
    return
  }
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v))
}

export function resetGlobalTheme() {
  applyGlobalTheme(null)
}
