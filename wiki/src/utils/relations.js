// Classe un lien à partir de son libellé : 'hostile', 'ally' ou 'neutral'.
export function relationKind(type = '') {
  if (/ennemi|rival|hostile|adversaire|traqu/i.test(type)) return 'hostile'
  if (/alli|ami|partenaire|famille|mentor|soutien/i.test(type)) return 'ally'
  return 'neutral'
}
