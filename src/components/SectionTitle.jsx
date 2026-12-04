import Reveal from './Reveal'

/** 章節標題：編號 + 細線 + 中文標題 */
export default function SectionTitle({ index, title, children, align = 'left', className = '' }) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'text-center' : ''} ${className}`}>
      <div className={`flex items-center gap-4 ${center ? 'justify-center' : ''}`}>
        <span className="font-serif text-lg italic text-bronze">{index}</span>
        <span className="h-px w-12 bg-bronze/50" />
      </div>
      <h2 className="display mt-5 text-4xl md:text-5xl">{title}</h2>
      {children && (
        <p className={`mt-5 max-w-md leading-loose text-warm ${center ? 'mx-auto' : ''}`}>{children}</p>
      )}
    </Reveal>
  )
}
