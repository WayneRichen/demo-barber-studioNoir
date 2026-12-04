import { stylists, getStylist } from '../data/stylists'
import { addDays, fromKey, startOfToday, toKey } from './date'

export const OPEN_HOUR = 10
export const CLOSE_HOUR = 20
export const HOURS = Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i)
export const BOOKING_WINDOW_DAYS = 30
export const SHOP_CLOSED_WEEKDAY = 1 // 週一公休
export const ANY = 'any'

const STORAGE_KEY = 'studio-noir:bookings'

/** 服務需要佔用幾個「一小時」時段 */
export const slotsNeeded = (service) => Math.ceil(service.duration / 60)

/* ---------- 可重現的假資料 ---------- */

function hashString(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const mockCache = new Map()

/**
 * 以「設計師 + 日期」為種子產生既有預約。
 * 每筆預約會依服務長度連續佔用 1–3 個時段，因此後面的時段也會是「已預約」。
 */
function mockBookedHours(stylistId, dateKey) {
  const cacheKey = `${stylistId}|${dateKey}`
  if (mockCache.has(cacheKey)) return mockCache.get(cacheKey)

  const rand = mulberry32(hashString(cacheKey))
  const booked = HOURS.map(() => false)
  const lengths = [1, 1, 1, 2, 2, 3]
  let i = 0
  while (i < HOURS.length) {
    if (rand() < 0.34) {
      const len = lengths[Math.floor(rand() * lengths.length)]
      for (let k = 0; k < len && i + k < HOURS.length; k++) booked[i + k] = true
      i += len
    } else {
      i += 1
    }
  }
  mockCache.set(cacheKey, booked)
  return booked
}

/* ---------- 使用者自己的預約（localStorage） ---------- */

export function loadBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export function saveBooking(booking) {
  const all = loadBookings()
  all.push(booking)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

/** 某設計師某天每個時段是否已被佔用（假資料 + 使用者預約） */
export function bookedHours(stylistId, dateKey) {
  const booked = mockBookedHours(stylistId, dateKey).slice()
  for (const b of loadBookings()) {
    if (b.stylistId !== stylistId || b.date !== dateKey) continue
    for (let k = 0; k < b.slots; k++) {
      const idx = b.startHour - OPEN_HOUR + k
      if (idx >= 0 && idx < HOURS.length) booked[idx] = true
    }
  }
  return booked
}

/* ---------- 日期判斷 ---------- */

export const lastBookableDate = () => addDays(startOfToday(), BOOKING_WINDOW_DAYS)

export function isWithinWindow(dateKey) {
  const d = fromKey(dateKey)
  return d >= startOfToday() && d <= lastBookableDate()
}

/** 設計師當天不能上班的原因；可上班回傳 null */
export function stylistOffReason(stylist, dateKey) {
  const d = fromKey(dateKey)
  if (d.getDay() === SHOP_CLOSED_WEEKDAY) return '公休'
  if (d.getDay() === stylist.dayOff) return '休假'
  if (stylist.leaves.includes(dateKey)) return '休假'
  if (stylist.fullyBookedDays && d < addDays(startOfToday(), stylist.fullyBookedDays)) return '已滿'
  return null
}

function isPastHour(dateKey, hour) {
  if (dateKey !== toKey(new Date())) return false
  return hour <= new Date().getHours()
}

/* ---------- 時段狀態 ---------- */

/**
 * available：可預約
 * booked：此時段已被預約
 * short：開始時段空著，但連續空檔不足以完成服務（或會超過打烊時間）
 * past：今日已過的時段
 * off：設計師當日不上班
 */
export function stylistSlotStatus(stylist, dateKey, hour, service) {
  if (stylistOffReason(stylist, dateKey)) return 'off'
  if (isPastHour(dateKey, hour)) return 'past'

  const booked = bookedHours(stylist.id, dateKey)
  const idx = hour - OPEN_HOUR
  if (booked[idx]) return 'booked'

  const need = slotsNeeded(service)
  if (idx + need > HOURS.length) return 'short'
  for (let k = 1; k < need; k++) {
    if (booked[idx + k]) return 'short'
  }
  return 'available'
}

const candidatesFor = (stylistId) => (stylistId === ANY ? stylists : [getStylist(stylistId)])

/** 綜合狀態：「不指定」時只要任一位設計師可接即為可預約 */
export function slotStatus(stylistId, dateKey, hour, service) {
  const statuses = candidatesFor(stylistId).map((s) => stylistSlotStatus(s, dateKey, hour, service))
  if (statuses.includes('available')) return 'available'
  if (statuses.includes('past')) return 'past'
  if (statuses.includes('short')) return 'short'
  return 'booked'
}

export function daySlots(stylistId, dateKey, service) {
  return HOURS.map((hour) => ({ hour, status: slotStatus(stylistId, dateKey, hour, service) }))
}

/** 月曆每一天的狀態 */
export function dateStatus(stylistId, dateKey, service) {
  const d = fromKey(dateKey)
  if (d < startOfToday()) return { available: false, reason: 'past' }
  if (!isWithinWindow(dateKey)) return { available: false, reason: 'out' }
  if (d.getDay() === SHOP_CLOSED_WEEKDAY) return { available: false, reason: '公休' }

  if (stylistId !== ANY) {
    const off = stylistOffReason(getStylist(stylistId), dateKey)
    if (off) return { available: false, reason: off }
  }
  const open = HOURS.some((h) => slotStatus(stylistId, dateKey, h, service) === 'available')
  return open ? { available: true, reason: null } : { available: false, reason: '已滿' }
}

/** 「不指定設計師」時，指派當天最空閒且可接此時段的設計師 */
export function assignStylist(dateKey, hour, service) {
  const free = stylists.filter((s) => stylistSlotStatus(s, dateKey, hour, service) === 'available')
  if (!free.length) return null
  const load = (s) => bookedHours(s.id, dateKey).filter(Boolean).length
  return free.sort((a, b) => load(a) - load(b))[0]
}

/** 從今天起，最近一個可預約的日期 */
export function nextAvailableDate(stylistId, service) {
  for (let i = 0; i <= BOOKING_WINDOW_DAYS; i++) {
    const key = toKey(addDays(startOfToday(), i))
    if (dateStatus(stylistId, key, service).available) return key
  }
  return null
}

/** 設計師卡片上的可預約狀態 */
export function stylistAvailability(stylist, service) {
  const next = nextAvailableDate(stylist.id, service)
  if (!next) return { level: 'full', label: '近期已滿', next: null }
  if (stylist.fullyBookedDays) return { level: 'limited', label: '近期已滿', next }
  const todayKey = toKey(startOfToday())
  return next === todayKey
    ? { level: 'open', label: '今日可預約', next }
    : { level: 'open', label: '可預約', next }
}

export function generateBookingId(dateKey) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)]
  return `SN-${dateKey.replaceAll('-', '')}-${code}`
}
