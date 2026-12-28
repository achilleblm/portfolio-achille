// Position de la dernière icône touchée sur l'écran d'accueil mobile, par app :
// sert d'origine / de cible aux animations d'ouverture et de fermeture façon iOS.
export interface IconRect { cx: number; cy: number; w: number; h: number }
export const iconRects: Record<string, IconRect> = {}
export function rememberIcon(id: string, el: Element | null) {
  if (!el) return
  const r = el.getBoundingClientRect()
  iconRects[id] = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width, h: r.height }
}
