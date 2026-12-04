import { useMemo, useState } from 'react'
import { WEEKDAYS, fromKey, startOfToday, toKey } from '../lib/date'
import { lastBookableDate } from '../lib/booking'

/**
 * 月曆
 * getStatus(dateKey) → { available, reason }
 */
export default function Calendar({ value, onChange, getStatus }) {
  const today = startOfToday()
  const maxDate = lastBookableDate()
  const minMonth = new Date(today.getFullYear(), today.getMonth(), 1)
  const maxMonth = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)

  const [view, setView] = useState(() => {
    const d = value ? fromKey(value) : today
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })

  const cells = useMemo(() => {
    const first = view.getDay()
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
    const list = Array.from({ length: first }, () => null)
    for (let d = 1; d <= days; d++) {
      const key = toKey(new Date(view.getFullYear(), view.getMonth(), d))
      list.push({ day: d, key, ...getStatus(key) })
    }
    return list
  }, [view, getStatus])

  const canPrev = view > minMonth
  const canNext = view < maxMonth
  const shift = (n) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1))
  const todayKey = toKey(today)

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          onClick={() => shift(-1)}
          disabled={!canPrev}
          className="p-2 font-serif text-2xl text-warm transition-colors hover:text-bronze disabled:opacity-20"
          aria-label="上個月"
        >
          ‹
        </button>
        <p className="font-serif text-2xl">
          {view.getFullYear()} 年 {view.getMonth() + 1} 月
        </p>
        <button
          onClick={() => shift(1)}
          disabled={!canNext}
          className="p-2 font-serif text-2xl text-warm transition-colors hover:text-bronze disabled:opacity-20"
          aria-label="下個月"
        >
          ›
        </button>
      </div>

      <div className="mt-6 grid grid-cols-7 text-center text-xs tracking-widest text-mute">
        {WEEKDAYS.map((w) => (
          <span key={w} className="py-2">
            {w}
          </span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1">
        {cells.map((c, i) => {
          if (!c) return <span key={`e${i}`} />
          const selected = value === c.key
          const tag = c.reason === '公休' ? '公休' : c.reason === '休假' ? '休假' : c.reason === '已滿' ? '已滿' : null
          return (
            <button
              key={c.key}
              disabled={!c.available}
              onClick={() => onChange(c.key)}
              aria-pressed={selected}
              aria-label={`${c.key}${c.available ? ' 可預約' : tag ? ` ${tag}` : ' 不可預約'}`}
              className={`relative flex aspect-square flex-col items-center justify-center border transition-all duration-300 ${
                selected
                  ? 'border-bronze bg-bronze text-noir'
                  : c.available
                    ? 'border-line text-ivory hover:border-bronze'
                    : 'border-transparent text-mute/50'
              }`}
            >
              <span className={`font-serif text-lg md:text-xl ${c.reason === 'past' ? 'opacity-40' : ''}`}>
                {c.day}
              </span>
              {c.available && !selected && <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-bronze md:bottom-2" />}
              {tag && <span className="absolute bottom-1 text-[10px] tracking-wider text-mute md:bottom-1.5">{tag}</span>}
              {c.key === todayKey && (
                <span className={`absolute top-1 right-1.5 text-[9px] ${selected ? 'text-noir' : 'text-bronze'}`}>今</span>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-warm">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
          可預約
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 bg-bronze" />
          已選擇
        </span>
        <span className="text-mute">週一公休・可預約未來 30 天</span>
      </div>
    </div>
  )
}
