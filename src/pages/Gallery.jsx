import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import Lightbox from '../components/Lightbox'
import { img } from '../data/shop'
import { categories, getCategory, works } from '../data/gallery'
import { getStylist, stylists } from '../data/stylists'

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
      <span className="w-16 shrink-0 text-xs tracking-[0.3em] text-mute">{label}</span>
      <div className="flex flex-wrap gap-2">
        {[{ id: 'all', name: '全部' }, ...options].map((o) => (
          <button
            key={o.id}
            onClick={() => onChange(o.id)}
            aria-pressed={value === o.id}
            className={`border px-4 py-2 text-sm transition-all duration-300 ${
              value === o.id
                ? 'border-bronze bg-bronze text-noir'
                : 'border-line text-warm hover:border-ivory/40 hover:text-ivory'
            }`}
          >
            {o.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  const [category, setCategory] = useState('all')
  const [stylist, setStylist] = useState('all')
  const [index, setIndex] = useState(null)

  const filtered = useMemo(
    () =>
      works.filter(
        (w) => (category === 'all' || w.category === category) && (stylist === 'all' || w.stylist === stylist),
      ),
    [category, stylist],
  )

  return (
    <>
      <PageHeader index="04" title="作品集" intro="每一顆頭，都是一次量身剪裁。" image="interior-wide" />

      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="space-y-5 border-b border-line pb-10">
            <FilterGroup label="髮型" options={categories} value={category} onChange={setCategory} />
            <FilterGroup
              label="設計師"
              options={stylists.map((s) => ({ id: s.id, name: s.name }))}
              value={stylist}
              onChange={setStylist}
            />
          </div>

          <p className="mt-8 text-sm text-mute">
            共 <span className="font-serif text-lg text-ivory">{filtered.length}</span> 件作品
          </p>

          {filtered.length === 0 ? (
            <div className="py-32 text-center">
              <p className="font-serif text-2xl text-warm">這個組合暫時沒有作品</p>
              <button
                onClick={() => {
                  setCategory('all')
                  setStylist('all')
                }}
                className="btn-line mt-8"
              >
                清除篩選
              </button>
            </div>
          ) : (
            <motion.div layout className="mt-8 columns-2 gap-3 md:columns-3 md:gap-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((w, i) => (
                  <motion.button
                    layout
                    key={w.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setIndex(i)}
                    className="group relative mb-3 block w-full break-inside-avoid overflow-hidden md:mb-4"
                  >
                    <img
                      src={img(w.image)}
                      alt={w.title}
                      loading="lazy"
                      className="w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-noir/90 via-noir/10 to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:p-6">
                      <span className="text-xs tracking-[0.3em] text-bronze">{getCategory(w.category).name}</span>
                      <span className="mt-1 font-serif text-xl md:text-2xl">{w.title}</span>
                      <span className="mt-1 text-xs text-warm">設計師 {getStylist(w.stylist).name}</span>
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <Lightbox items={filtered} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  )
}
