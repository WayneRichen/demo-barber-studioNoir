import { Link } from 'react-router-dom'
import Logo from './Logo'
import { navItems } from './Header'
import { shop } from '../data/shop'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="container-x grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-3">
          <Logo />
          <p className="mt-8 max-w-xs leading-loose text-warm">為講究的男人，留一張椅子。</p>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow">造訪</h3>
          <p className="mt-6 leading-loose text-warm">
            {shop.address}
            <br />
            {shop.transit}
          </p>
        </div>

        <div className="md:col-span-4">
          <h3 className="eyebrow">營業時間</h3>
          <ul className="mt-6 space-y-2 text-warm">
            {shop.hours.map((h) => (
              <li key={h.days} className="flex max-w-60 justify-between gap-6 whitespace-nowrap">
                <span>{h.days}</span>
                <span className="w-32 text-right font-serif text-lg text-ivory">{h.time}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2 text-warm">
            <li className="flex gap-4">
              <span>電話</span>
              <a href={shop.phoneHref} className="text-ivory hover:text-bronze">
                {shop.phone}
              </a>
            </li>
            <li className="flex gap-4">
              <span>LINE</span>
              <a href={shop.lineHref} target="_blank" rel="noreferrer" className="text-ivory hover:text-bronze">
                {shop.line}
              </a>
            </li>
          </ul>
        </div>

        <nav className="md:col-span-2">
          <h3 className="eyebrow">選單</h3>
          <ul className="mt-6 space-y-3">
            {[...navItems, { to: '/booking', label: '線上預約' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-warm transition-colors hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-mute md:flex-row md:justify-between">
          <p>© 2026 STUDIO NOIR</p>
          <p>
            作品集展示網站・店家資訊為虛構・圖片來源{' '}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="underline hover:text-warm">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
