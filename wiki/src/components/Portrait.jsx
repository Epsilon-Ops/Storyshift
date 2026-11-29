import Icon from './Icon.jsx'

// Portrait d’un personnage. Par défaut : avatar, sinon image, sinon icône.
// `src` permet de forcer une autre image (ex. la plus grande sur la fiche).
export default function Portrait({ character, size = 48, className = '', src }) {
  const url = src ?? character.avatar ?? character.image
  if (url) {
    return (
      <img
        src={url}
        alt={`${character.firstName} ${character.lastName}`}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={`portrait ${className}`}
      />
    )
  }
  return <Icon name={character.icon} size={size} className={className} />
}
