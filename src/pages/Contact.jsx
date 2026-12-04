import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { shop } from '../data/shop'

function Item({ label, children }) {
  return (
    <div className="border-b border-line py-8">
      <h2 className="eyebrow">{label}</h2>
      <div className="mt-4 text-lg leading-loose">{children}</div>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <PageHeader index="06" title="聯絡我們" intro="藏在中山站的巷子裡，推開門就安靜了。" image="interior-gold" />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <Item label="地址">
              <p>{shop.address}</p>
              <p className="text-base text-warm">{shop.transit}</p>
              <a
                href={shop.mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm tracking-[0.2em] text-bronze hover:text-bronze-light"
              >
                在 Google Maps 開啟 →
              </a>
            </Item>

            <Item label="營業時間">
              <ul>
                {shop.hours.map((h) => (
                  <li key={h.days} className="flex max-w-xs justify-between">
                    <span className="text-warm">{h.days}</span>
                    <span className="w-32 text-right font-serif text-xl">{h.time}</span>
                  </li>
                ))}
              </ul>
            </Item>

            <Item label="聯絡電話">
              <a href={shop.phoneHref} className="font-serif text-3xl transition-colors hover:text-bronze">
                {shop.phone}
              </a>
            </Item>

            <Item label="LINE 官方帳號">
              <div className="flex flex-wrap items-center gap-6">
                <span className="font-serif text-3xl">{shop.line}</span>
                <a href={shop.lineHref} target="_blank" rel="noreferrer" className="btn-line !px-5 !py-2.5">
                  加入好友
                </a>
              </div>
              <p className="mt-2 text-sm text-warm">改期、取消、髮型諮詢，都可以直接傳訊息。</p>
            </Item>

            <div className="pt-10">
              <Link to="/booking" className="btn-gold">
                線上預約
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <div className="relative h-[420px] overflow-hidden border border-line md:sticky md:top-28 md:h-[640px]">
              <iframe
                title="STUDIO NOIR 地圖"
                src={shop.mapEmbed}
                className="h-full w-full grayscale invert-[0.92] contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
