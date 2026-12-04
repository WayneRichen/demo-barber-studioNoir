import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { img } from '../data/shop'
import { services } from '../data/services'
import { formatDuration, formatPrice } from '../lib/date'

const notes = [
  '燙髮、染髮皆包含剪髮。',
  '採預約制，遲到超過 15 分鐘將視情況調整服務內容。',
  '如需取消或改期，請於前一日透過 LINE 告知。',
  '價格依髮長與髮量可能略有調整，現場會先告知。',
]

export default function Services() {
  return (
    <>
      <PageHeader index="02" title="服務項目" intro="五種服務，價格與時間清楚標示。" image="tools" />

      {/* 價目總覽 */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <div className="grid grid-cols-[1fr_auto_auto] gap-x-6 border-b border-bronze/40 pb-4 text-xs tracking-[0.3em] text-bronze md:gap-x-16">
                <span>項目</span>
                <span className="text-right">時間</span>
                <span className="w-24 text-right">價格</span>
              </div>
              {services.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className="group grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-line py-6 md:gap-x-16"
                >
                  <span className="font-serif text-2xl transition-colors group-hover:text-bronze md:text-3xl">{s.name}</span>
                  <span className="text-right text-sm text-warm">{s.duration} 分鐘</span>
                  <span className="w-24 text-right font-serif text-xl md:text-2xl">{formatPrice(s.price)}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 各項目詳細 */}
      <section className="border-t border-line">
        {services.map((s, i) => (
          <article key={s.id} id={s.id} className="scroll-mt-24 border-b border-line">
            <div className="container-x grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
              <Reveal className={`md:col-span-5 ${i % 2 ? 'md:order-2 md:col-start-8' : ''}`}>
                <div className="overflow-hidden">
                  <img src={img(s.image)} alt={s.name} className="aspect-[4/5] w-full object-cover" />
                </div>
              </Reveal>

              <Reveal delay={0.1} className={`md:col-span-6 ${i % 2 ? 'md:order-1' : 'md:col-start-7'}`}>
                <span className="font-serif text-lg italic text-bronze">0{i + 1}</span>
                <h2 className="display mt-4 text-4xl md:text-5xl">{s.name}</h2>
                <p className="mt-6 max-w-md leading-loose text-warm">{s.summary}</p>

                <dl className="mt-10 flex gap-14 border-y border-line py-6">
                  <div>
                    <dt className="text-xs tracking-[0.3em] text-mute">價格</dt>
                    <dd className="mt-2 font-serif text-3xl text-bronze">{formatPrice(s.price)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.3em] text-mute">服務時間</dt>
                    <dd className="mt-2 font-serif text-3xl">{formatDuration(s.duration)}</dd>
                  </div>
                </dl>

                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-warm">
                  {s.includes.map((x) => (
                    <li key={x} className="flex items-center gap-2">
                      <span className="h-1 w-1 rotate-45 bg-bronze" />
                      {x}
                    </li>
                  ))}
                </ul>

                <Link to={`/booking?service=${s.id}`} className="btn-line mt-10">
                  預約此服務
                </Link>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      {/* 注意事項 */}
      <section className="bg-coal py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <h2 className="display text-3xl md:text-4xl">預約須知</h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:col-start-6">
            <ol className="space-y-5">
              {notes.map((n, i) => (
                <li key={n} className="flex gap-6 border-b border-line pb-5 leading-relaxed text-warm">
                  <span className="font-serif text-bronze">0{i + 1}</span>
                  {n}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  )
}
