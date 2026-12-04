export const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

export const pad = (n) => String(n).padStart(2, '0')

export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const fromKey = (key) => {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const startOfToday = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export const addDays = (date, n) => {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

export const formatDate = (key) => {
  const d = fromKey(key)
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日（${WEEKDAYS[d.getDay()]}）`
}

export const formatShortDate = (key) => {
  const d = fromKey(key)
  return `${d.getMonth() + 1}/${d.getDate()}（${WEEKDAYS[d.getDay()]}）`
}

export const formatHour = (h) => `${pad(h)}:00`

/** 起始整點 + 服務分鐘數 → 結束時間字串 */
export const endTime = (startHour, minutes) => {
  const total = startHour * 60 + minutes
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

export const formatDuration = (minutes) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m} 分鐘`
  return m ? `${h} 小時 ${m} 分鐘` : `${h} 小時`
}

export const formatPrice = (n) => `NT$${n.toLocaleString('en-US')}`
