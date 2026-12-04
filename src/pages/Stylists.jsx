import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Lightbox from '../components/Lightbox'
import { img } from '../data/shop'
import { stylists } from '../data/stylists'
import { works } from '../data/gallery'
import { services } from '../data/services'
import { stylistAvailability } from '../lib/booking'
import { WEEKDAYS, formatShortDate } from '../lib/date'

export function AvailabilityBadge({ stylist }) {
  const a = useMemo(() => stylistAvailability(stylist, services[0]), [stylist])
  const color = a.level === 'open' ? 'bg-emerald-400/80' : a.level === 'limited' ? 'bg-bronze' : 'bg-mute'
  return (
    <span className="inline-flex items-center gap-2 text-xs tracking-widest text-warm">
      <span className={`h-1.5 w-1.5 rounded-full ${color}`} />
      {a.label}
      {a.level === 'limited' && a.next && <span className="text-mute">・{formatShortDate(a.next)} 起可約</span>}
    </span>
  )
}

function StylistSection({ stylist, index }) {
  const portfolio = works.filter((w) => w.stylist === stylist.id)
  const [lb, setLb] = useState(null)
  const reverse = index % 2 === 1

  return (
    <article id={stylist.id} className="scroll-mt-24 border-b border-line py-20 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <Reveal className={`md:col-span-5 ${reverse ? 'md:order-2 md:col-start-8' : ''}`}>
          <div className="relative">
            <img src={img(stylist.image)} alt={stylist.name} className="aspect-[4/5] w-full object-cover" />
            <span className="absolute top-5 left-5 bg-noir/80 px-3 py-1.5 text-xs tracking-[0.3em] text-bronze backdrop-blur">
              {stylist.title}
            </span>
          </div>
        </Reveal>

        <div className={`md:col-span-6 ${reverse ? 'md:order-1' : 'md:col-start-7'}`}>
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-serif text-lg italic text-bronze">0{index + 1}</span>
              <AvailabilityBadge stylist={stylist} />
            </div>
            <h2 className="display mt-4 text-6xl md:text-7xl">{stylist.name}</h2>
            <p className="mt-6 font-serif text-xl leading-relaxed text-ivory/90 md:text-2xl">「{stylist.style}」</p>
            <p className="mt-6 leading-loose text-warm">{stylist.bio}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <h3 className="eyebrow">專長</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {stylist.specialties.map((sp) => (
                    <li key={sp} className="border border-line px-3 py-1.5 text-sm text-ivory/90">
                      {sp}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow">經歷</h3>
                <ul className="mt-4 space-y-2 text-sm text-warm">
                  <li>
                    <span className="font-serif text-lg text-ivory">{stylist.years}</span> 年資歷
                  </li>
                  {stylist.experience.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10">
              <h3 className="eyebrow">個人作品</h3>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {portfolio.slice(0, 4).map((w, i) => (
                  <button key={w.id} onClick={() => setLb(i)} className="group overflow-hidden" aria-label={`查看作品：${w.title}`}>
                    <img
                      src={img(w.image)}
                      alt={w.title}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link to={`/booking?stylist=${stylist.id}`} className="btn-gold">
                預約 {stylist.name}
              </Link>
              <span className="text-sm text-mute">每週{WEEKDAYS[stylist.dayOff]}休假</span>
            </div>
          </Reveal>
        </div>
      </div>
      <Lightbox items={portfolio} index={lb} onClose={() => setLb(null)} onChange={setLb} />
    </article>
  )
}

export default function Stylists() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    }, 300)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <PageHeader index="03" title="設計師團隊" intro="每位設計師都有自己的專長，挑一位懂你的人。" image="razor-bw" />

      {/* 團隊速覽 */}
      <nav className="sticky top-[73px] z-30 border-b border-line bg-noir/90 backdrop-blur-md">
        <div className="container-x flex gap-8 overflow-x-auto py-4">
          {stylists.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="flex shrink-0 items-baseline gap-2 text-warm transition-colors hover:text-ivory"
            >
              <span className="font-serif text-xl">{s.name}</span>
              <span className="text-xs text-mute">{s.title}</span>
            </a>
          ))}
        </div>
      </nav>

      {stylists.map((s, i) => (
        <StylistSection key={s.id} stylist={s} index={i} />
      ))}
    </>
  )
}
