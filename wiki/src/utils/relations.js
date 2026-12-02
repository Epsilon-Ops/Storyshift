// Classe un lien à partir de son libellé : 'hostile', 'ally' ou 'neutral'.
export function relationKind(type = '') {
  if (/ennemi|rival|hostile|adversaire|traqu/i.test(type)) return 'hostile'
  if (/alli|ami|partenaire|famille|mentor|soutien/i.test(type)) return 'ally'
  return 'neutral'
}

// Lien enregistré entre un personnage et un autre (par id), ou null.
export function relationBetween(char, otherId) {
  return (char.relationships ?? []).find((r) => r.with === otherId) ?? null
}
