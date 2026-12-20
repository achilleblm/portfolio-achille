import { AnimatePresence, motion } from 'motion/react'
import { AppIcon } from '../icons'
import { useUI } from '../uiStore'

/** Bannières de notification façon macOS, en haut à droite. */
export default function Notifications() {
  const notifs = useUI((s) => s.notifs)
  const dismiss = useUI.getState().dismiss
  return (
    <div className="fixed right-3 top-[40px] z-[975] flex flex-col gap-2 w-[min(344px,calc(100vw-24px))] pointer-events-none">
      <AnimatePresence initial={false}>
        {notifs.map((n) => (
          <motion.div key={n.id} layout initial={{ x: 380, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 380, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={{ left: 0, right: 0.8 }}
            onDragEnd={(_, i) => { if (i.offset.x > 80) dismiss(n.id) }}
            role="status" onClick={() => { n.run?.(); dismiss(n.id) }}
            className="glass glass-menu pointer-events-auto rounded-[20px] p-3 flex gap-3 items-center cursor-default">
            <span className="w-[38px] h-[38px] flex-none">{n.icon ? <AppIcon id={n.icon} /> : <span className="block w-full h-full rounded-[10px]" style={{ background: 'var(--accent)' }} />}</span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-[12px] dim"><span>{n.app ?? ''}</span><span>maintenant</span></span>
              <span className="block text-[13.5px] font-semibold leading-snug">{n.title}</span>
              <span className="block text-[13px] leading-snug opacity-85">{n.body}</span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
