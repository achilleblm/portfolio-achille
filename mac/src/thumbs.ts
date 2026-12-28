import { toJpeg } from 'html-to-image'

/** Capture une miniature (JPEG) de la fenêtre d'une app, pour le Dock. Renvoie undefined en cas d'échec. */
export async function captureThumb(id: string, maxW = 320): Promise<string | undefined> {
  const el = document.querySelector<HTMLElement>(`[data-win="${id}"]`)
  if (!el) return undefined
  const dark = document.documentElement.dataset.theme !== 'light'
  try {
    const r = el.getBoundingClientRect()
    const scale = Math.min(0.7, maxW / Math.max(r.width, 1))
    return await Promise.race([
      toJpeg(el, { quality: 0.72, pixelRatio: scale, backgroundColor: dark ? '#26262b' : '#f4f4f7', cacheBust: false, style: { position: 'relative', left: '0px', top: '0px', insetInlineStart: '0px', insetBlockStart: '0px', insetInlineEnd: 'auto', insetBlockEnd: 'auto', transform: 'none', margin: '0px', opacity: '1' }, skipFonts: true, filter: (n) => !(n instanceof HTMLElement && (n.tagName === 'IFRAME' || n.tagName === 'OBJECT')) }),
      new Promise<undefined>((res) => setTimeout(() => res(undefined), 700)),
    ])
  } catch {
    return undefined
  }
}
