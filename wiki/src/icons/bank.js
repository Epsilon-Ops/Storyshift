// Banque d’icônes SVG. Chaque entrée est un composant acceptant les props SVG (width, height, x, y, className...).
// Pour ajouter une icône : créer une entrée avec le tracé (attribut d des <path>) et la référencer
// par son nom dans le champ `icon` d’un personnage ou `icon` d’une capacité.
import { createElement as h } from 'react'

const BASE = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const svg = (paths) => (props) =>
  h('svg', { ...BASE, ...props }, ...paths.map((d, i) => h('path', { key: i, d })))

export const ICONS = {
  bolt: svg(['M13 2 4 14h7l-1 8 9-12h-7l1-8z']),
  sword: svg(['M4 20l4-1 11-11-3-3L5 16z', 'M14 6l4 4', 'M3 21l3-3']),
  flask: svg(['M9 3h6', 'M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3']),
  shield: svg(['M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z']),
  eye: svg(['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z']),
  star: svg(['M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z']),
  heart: svg(['M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z']),
  acorn: (props) =>
  h('svg', {
    ...BASE,
    ...props,
    viewBox: '22.294 0 467.479 512.067',
    fill: 'currentColor',
    stroke: 'none',
  },
    h('path', {
      d: 'M356.207 89.044h-69.031C276.825 38.311 231.858 0 178.12 0c-12.31 0-22.261 9.973-22.261 22.261s9.951 22.261 22.261 22.261c28.984 0 53.471 18.677 62.687 44.522H178.12c-85.905 0-155.826 69.899-155.826 155.826 0 12.288 9.951 22.261 22.261 22.261h23.908c5.031 46.236 26.09 154.312 114.643 211.567 7.19 4.675 15.716 7.079 26.001 7.324a4.97 4.97 0 0 1 2.805 1.024l16.874 13.512c9.594 7.68 21.103 11.509 32.59 11.509 11.509 0 22.995-3.829 32.612-11.509l16.028-12.8c1.647-1.336 2.872-1.714 3.094-1.736 9.661.312 19.256-2.538 27.136-7.68 87.819-57.255 102.645-163.996 104.782-211.211h22.484c12.31 0 22.261-9.973 22.261-22.261 0-72.059-58.346-155.826-133.566-155.826M69.064 222.609c10.329-50.733 55.296-89.043 109.056-89.043h178.087c41.005 0 77 44.744 86.573 89.043z'
    })
  ),
  // Icône de secours, affichée quand un nom n’existe pas dans la banque.
  unknown: svg(['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6', 'M12 17h.01']),
}
