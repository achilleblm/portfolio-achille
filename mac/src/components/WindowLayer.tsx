import { AnimatePresence } from 'motion/react'
import { activeId, useStore } from '../store'
import Window from './Window'

export default function WindowLayer() {
  const windows = useStore((s) => s.windows)
  const act = activeId(windows)
  return (
    <AnimatePresence>
      {Object.values(windows).map((w) => (w ? <Window key={w.id} win={w} active={act === w.id} /> : null))}
    </AnimatePresence>
  )
}
