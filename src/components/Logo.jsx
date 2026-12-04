import { Link } from 'react-router-dom'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`group inline-flex flex-col leading-none ${className}`} aria-label="STUDIO NOIR 首頁">
      <span className="font-serif text-[22px] font-medium tracking-[0.32em] text-ivory transition-colors group-hover:text-bronze-light">
        STUDIO NOIR
      </span>
      <span className="mt-1.5 h-px w-8 bg-bronze transition-all duration-500 group-hover:w-full" />
    </Link>
  )
}
