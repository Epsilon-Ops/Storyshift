// Renvoie les éléments de `list` dont l'id figure dans `ids`.
export const pick = (list, ids = []) => list.filter((item) => ids.includes(item.id))
