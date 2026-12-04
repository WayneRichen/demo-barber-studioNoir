import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'

export const navItems = [
  { to: '/', label: '首頁' },
  { to: '/services', label: '服務項目' },
  { to: '/stylists', label: '設計師' },
  { to: '/gallery', label: '作品集' },
  { to: '/contact', label: '聯絡我們' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 換頁時關閉手機選單
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? 'border-b border-line bg-noir/90 py-4 backdrop-blur-md' : 'border-b border-transparent py-7'
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-10 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-[13px] tracking-[0.2em] transition-colors hover:text-ivory ${
                    isActive ? 'text-ivory' : 'text-warm'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-2 left-0 h-px bg-bronze transition-all duration-500 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <Link to="/booking" className="btn-line !px-6 !py-3 !text-[12px]">
              線上預約
            </Link>
          </nav>

          <button
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '關閉選單' : '開啟選單'}
            aria-expanded={open}
          >
            <span className={`h-px w-6 bg-ivory transition-all duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-6 bg-ivory transition-all duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-noir px-6 pt-32 pb-10 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <nav className="flex flex-col gap-2">
              {[...navItems, { to: '/booking', label: '線上預約' }].map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.5 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline gap-5 border-b border-line py-4 font-serif text-3xl ${
                        isActive ? 'text-bronze' : 'text-ivory'
                      }`
                    }
                  >
                    <span className="font-serif text-sm italic text-mute">0{i + 1}</span>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <p className="mt-auto text-sm leading-loose text-mute">
              週二至週日 10:00 – 20:00
              <br />
              台北市中山區・捷運中山站
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
