import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { img } from '../data/shop'
import { getStylist } from '../data/stylists'
import { getCategory } from '../data/gallery'

/** 作品 Lightbox：支援鍵盤 ← → Esc、點背景關閉 */
export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null && index >= 0
  const item = open ? items[index] : null

  const go = useCallback(
    (dir) => onChange((index + dir + items.length) % items.length),
    [index, items.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, go, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-noir/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <button
            className="absolute top-6 right-6 z-10 p-2 text-sm tracking-[0.3em] text-warm hover:text-ivory"
            onClick={onClose}
          >
            關閉 ✕
          </button>

          <button
            className="absolute left-2 z-10 p-4 font-serif text-4xl text-warm transition-colors hover:text-bronze md:left-8"
            onClick={(e) => {
              e.stopPropagation()
              go(-1)
            }}
            aria-label="上一張"
          >
            ‹
          </button>
          <button
            className="absolute right-2 z-10 p-4 font-serif text-4xl text-warm transition-colors hover:text-bronze md:right-8"
            onClick={(e) => {
              e.stopPropagation()
              go(1)
            }}
            aria-label="下一張"
          >
            ›
          </button>

          <motion.figure
            key={item.id}
            className="flex max-h-[90vh] max-w-[88vw] flex-col items-center"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={img(item.image)} alt={item.title} className="max-h-[78vh] w-auto object-contain" />
            <figcaption className="mt-5 flex w-full items-baseline justify-between gap-8 text-sm">
              <span>
                <span className="font-serif text-xl text-ivory">{item.title}</span>
                <span className="ml-4 text-warm">{getCategory(item.category)?.name}</span>
              </span>
              <span className="text-warm">
                設計師 <span className="font-serif text-lg text-bronze">{getStylist(item.stylist)?.name}</span>
                <span className="ml-4 font-serif text-mute">
                  {index + 1} / {items.length}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
