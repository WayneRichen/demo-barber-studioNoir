import { motion } from 'framer-motion'
import { img } from '../data/shop'

/** 內頁頁首 */
export default function PageHeader({ index, title, intro, image }) {
  return (
    <header className="grain relative overflow-hidden border-b border-line pt-40 pb-20 md:pt-48 md:pb-28">
      {image && (
        <div className="absolute inset-0">
          <img src={img(image)} alt="" className="h-full w-full object-cover opacity-25 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-noir/70 via-noir/60 to-noir" />
        </div>
      )}
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4">
            <span className="font-serif text-lg italic text-bronze">{index}</span>
            <span className="h-px w-12 bg-bronze/50" />
          </div>
          <h1 className="display mt-6 text-5xl md:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-lg leading-loose text-warm">{intro}</p>}
        </motion.div>
      </div>
    </header>
  )
}
