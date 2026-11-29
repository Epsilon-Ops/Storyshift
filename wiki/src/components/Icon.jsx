import { memo } from 'react'
import { ICONS } from '../icons/bank.js'

// Affiche une icône de la banque par son nom. Les props supplémentaires (x, y...) sont transmises au SVG.
function Icon({ name, size = 40, className = '', ...rest }) {
  const Svg = ICONS[name] ?? ICONS.unknown
  return <Svg width={size} height={size} className={`icon ${className}`} aria-hidden="true" {...rest} />
}

export default memo(Icon)
