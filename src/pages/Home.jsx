import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import Lightbox from '../components/Lightbox'
import { img } from '../data/shop'
import { services } from '../data/services'
import { stylists } from '../data/stylists'
import { works } from '../data/gallery'
import { formatDuration, formatPrice } from '../lib/date'

const ease = [0.22, 1, 0.36, 1]

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 160])
  const fade = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section className="grain relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <motion.img
          src={img('hero')}
          alt="STUDIO NOIR 店內"
          className="h-full w-full object-cover"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/50 to-noir/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-noir/80 via-noir/20 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-noir/80 to-transparent" />

      <motion.div style={{ opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-24 md:pb-32">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease }}
        >
          台北・中山　男士理髮
        </motion.p>
        <h1 className="display mt-6 text-[13vw] leading-[0.95] tracking-[0.06em] md:text-[8.5rem]">
          {['STUDIO', 'NOIR'].map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 1.2, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, ease }}
        >
          <p className="font-serif text-2xl text-ivory/90 md:text-3xl">為講究的男人，留一張椅子。</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/booking" className="btn-gold">
              線上預約
            </Link>
            <Link to="/services" className="btn-line">
              服務項目
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="h-12 w-px overflow-hidden bg-ivory/15">
          <motion.span
            className="block h-1/2 w-full bg-bronze"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  )
}

function Philosophy() {
  const stats = [
    { value: '1:1', label: '一對一預約制' },
    { value: '15', label: '年資深店長' },
    { value: '4', label: '張座位，不趕時間' },
  ]
  return (
    <section className="py-28 md:py-40">
      <div className="container-x grid items-center gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <div className="relative">
              <img src={img('interior-chair')} alt="店內理髮椅" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full border border-bronze/40 md:-right-6 md:-bottom-6" />
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <SectionTitle index="01" title="慢下來，才看得見細節。" />
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 leading-loose text-warm">
              <p>我們不追趕流行，只在意這個髮型適不適合你。</p>
              <p>每一位客人，都從一次完整的諮詢開始：頭型、髮流、工作場合、習慣怎麼整理。剪完之後，你會知道明天早上要怎麼抓。</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-14 grid grid-cols-3 border-t border-line pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-serif text-4xl text-bronze md:text-5xl">{s.value}</dt>
                  <dd className="mt-2 text-xs tracking-widest text-warm md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ServicesPreview() {
  const [active, setActive] = useState(0)
  return (
    <section className="border-y border-line bg-coal py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle index="02" title="服務項目" />
          <Reveal>
            <Link to="/services" className="text-sm tracking-[0.25em] text-warm transition-colors hover:text-bronze">
              查看完整說明 →
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <ul className="md:col-span-7">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06}>
                <li>
                  <Link
                    to={`/booking?service=${s.id}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex items-baseline gap-6 border-b border-line py-7"
                  >
                    <span className="font-serif text-sm italic text-mute">0{i + 1}</span>
                    <span className="flex-1">
                      <span
                        className={`block font-serif text-2xl transition-colors duration-500 md:text-3xl ${
                          active === i ? 'text-ivory' : 'text-ivory/60'
                        }`}
                      >
                        {s.name}
                      </span>
                      <span className="mt-1 block text-sm text-mute">{formatDuration(s.duration)}</span>
                    </span>
                    <span className={`font-serif text-xl transition-colors md:text-2xl ${active === i ? 'text-bronze' : 'text-warm'}`}>
                      {formatPrice(s.price)}
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>

          <div className="hidden md:col-span-4 md:col-start-9 md:block">
            <div className="sticky top-32 aspect-[3/4] overflow-hidden">
              {services.map((s, i) => (
                <img
                  key={s.id}
                  src={img(s.image)}
                  alt={s.name}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                />
              ))}
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir to-transparent p-6 pt-16 text-sm leading-relaxed text-ivory/90">
                {services[active].summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StylistsPreview() {
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle index="03" title="設計師">
            四位設計師，四種專長。
          </SectionTitle>
          <Reveal>
            <Link to="/stylists" className="text-sm tracking-[0.25em] text-warm transition-colors hover:text-bronze">
              認識團隊 →
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {stylists.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <Link to={`/stylists#${s.id}`} className="group block">
                <div className="overflow-hidden">
                  <img
                    src={img(s.image)}
                    alt={s.name}
                    className="aspect-[3/4] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl md:text-3xl">{s.name}</h3>
                  <span className="text-xs tracking-widest text-bronze">{s.title}</span>
                </div>
                <p className="mt-2 text-sm text-warm">{s.specialties.slice(0, 2).join('・')}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryPreview() {
  const picks = [works[0], works[6], works[12], works[16], works[7]]
  const [index, setIndex] = useState(null)
  return (
    <section className="border-t border-line py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle index="04" title="作品" />
          <Reveal>
            <Link to="/gallery" className="text-sm tracking-[0.25em] text-warm transition-colors hover:text-bronze">
              瀏覽作品集 →
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {picks.map((w, i) => (
            <Reveal
              key={w.id}
              delay={i * 0.06}
              className={i === 0 ? 'col-span-2 md:row-span-2' : ''}
            >
              <button onClick={() => setIndex(i)} className="group relative block h-full w-full overflow-hidden">
                <img
                  src={img(w.image)}
                  alt={w.title}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i === 0 ? 'aspect-[4/5] md:aspect-auto' : 'aspect-[4/5]'}`}
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-noir/80 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="font-serif text-xl">{w.title}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={picks} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  )
}

function BookingCta() {
  return (
    <section className="grain relative overflow-hidden py-36 md:py-48">
      <img src={img('interior-gold')} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-noir/75" />
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow">線上預約</p>
          <h2 className="display mx-auto mt-6 max-w-2xl text-4xl md:text-6xl">留給自己一小時。</h2>
          <p className="mx-auto mt-6 max-w-md leading-loose text-warm">選服務、選設計師、選時間，一分鐘完成預約。</p>
          <Link to="/booking" className="btn-gold mt-12">
            立即預約
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <ServicesPreview />
      <StylistsPreview />
      <GalleryPreview />
      <BookingCta />
    </>
  )
}
