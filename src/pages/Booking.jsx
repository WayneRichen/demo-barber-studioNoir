import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Calendar from '../components/Calendar'
import { img } from '../data/shop'
import { getService, services } from '../data/services'
import { getStylist, stylists } from '../data/stylists'
import {
  ANY,
  assignStylist,
  dateStatus,
  daySlots,
  generateBookingId,
  saveBooking,
  slotsNeeded,
  stylistAvailability,
} from '../lib/booking'
import { endTime, formatDate, formatDuration, formatHour, formatPrice, formatShortDate } from '../lib/date'

const STEPS = ['服務', '設計師', '日期', '時段', '資料', '確認']

const EMPTY_FORM = { name: '', phone: '', email: '', note: '', firstVisit: '' }

/* ---------- 共用小元件 ---------- */

function StepHeading({ index, title, hint }) {
  return (
    <div className="mb-10">
      <p className="font-serif text-lg italic text-bronze">Step {index}</p>
      <h2 className="display mt-2 text-3xl md:text-4xl">{title}</h2>
      {hint && <p className="mt-3 text-sm leading-relaxed text-warm">{hint}</p>}
    </div>
  )
}

function Stepper({ step, maxStep, onJump }) {
  return (
    <ol className="flex items-center gap-1 overflow-x-auto md:gap-2">
      {STEPS.map((label, i) => {
        const n = i + 1
        const done = n < step
        const current = n === step
        const reachable = n <= maxStep
        return (
          <li key={label} className="flex shrink-0 items-center gap-1 md:gap-2">
            <button
              disabled={!reachable || current}
              onClick={() => onJump(n)}
              className={`flex items-center gap-2 px-1 py-1 text-xs tracking-widest transition-colors md:text-sm ${
                current ? 'text-ivory' : done ? 'text-bronze hover:text-bronze-light' : 'text-mute'
              } disabled:cursor-default`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center border font-serif text-sm ${
                  current ? 'border-bronze bg-bronze text-noir' : done ? 'border-bronze/60' : 'border-line'
                }`}
              >
                {done ? '✓' : n}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </button>
            {n < STEPS.length && <span className={`h-px w-4 md:w-8 ${done ? 'bg-bronze/60' : 'bg-line'}`} />}
          </li>
        )
      })}
    </ol>
  )
}

function SummaryRow({ label, children }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-4">
      <dt className="shrink-0 text-xs tracking-[0.25em] text-mute">{label}</dt>
      <dd className="text-right">{children ?? <span className="text-mute">—</span>}</dd>
    </div>
  )
}

/* ---------- 各步驟 ---------- */

function ServiceStep({ value, onSelect }) {
  return (
    <div className="grid gap-3">
      {services.map((s) => {
        const active = value === s.id
        return (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            aria-pressed={active}
            className={`group flex items-center gap-5 border p-4 text-left transition-all duration-300 md:p-5 ${
              active ? 'border-bronze bg-bronze/[0.07]' : 'border-line hover:border-ivory/30'
            }`}
          >
            <img src={img(s.image)} alt="" className="h-16 w-16 shrink-0 object-cover md:h-20 md:w-20" />
            <span className="flex-1">
              <span className="block font-serif text-xl md:text-2xl">{s.name}</span>
              <span className="mt-1 block text-sm text-warm">{s.duration} 分鐘</span>
            </span>
            <span className={`font-serif text-xl md:text-2xl ${active ? 'text-bronze' : ''}`}>{formatPrice(s.price)}</span>
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                active ? 'border-bronze' : 'border-line'
              }`}
            >
              {active && <span className="h-2.5 w-2.5 rounded-full bg-bronze" />}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function StylistStep({ value, service, onSelect }) {
  const anyNext = useMemo(() => {
    const a = stylistAvailability({ id: ANY, fullyBookedDays: 0 }, service)
    return a.next
  }, [service])

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {stylists.map((s) => {
        const a = stylistAvailability(s, service)
        const active = value === s.id
        const disabled = !a.next
        return (
          <button
            key={s.id}
            disabled={disabled}
            onClick={() => onSelect(s.id)}
            aria-pressed={active}
            className={`flex gap-4 border p-4 text-left transition-all duration-300 disabled:opacity-40 ${
              active ? 'border-bronze bg-bronze/[0.07]' : 'border-line hover:border-ivory/30'
            }`}
          >
            <img src={img(s.image)} alt={s.name} className="h-28 w-22 shrink-0 object-cover" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-baseline justify-between gap-2">
                <span className="font-serif text-2xl">{s.name}</span>
                <span className="text-xs tracking-widest text-bronze">{s.title}</span>
              </span>
              <span className="mt-1 text-xs text-warm">{s.specialties.join('・')}</span>
              <span className="mt-1 text-xs text-mute">資歷 {s.years} 年・{s.experience[1]}</span>
              <span className="mt-auto flex items-center gap-2 pt-2 text-xs">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    a.level === 'open' ? 'bg-emerald-400/80' : a.level === 'limited' ? 'bg-bronze' : 'bg-mute'
                  }`}
                />
                <span className="text-warm">
                  {a.next ? (a.level === 'limited' ? `近期已滿・${formatShortDate(a.next)} 起可約` : `最快 ${formatShortDate(a.next)}`) : '30 天內已滿'}
                </span>
              </span>
            </span>
          </button>
        )
      })}

      <button
        onClick={() => onSelect(ANY)}
        aria-pressed={value === ANY}
        className={`flex items-center gap-4 border p-5 text-left transition-all duration-300 sm:col-span-2 ${
          value === ANY ? 'border-bronze bg-bronze/[0.07]' : 'border-dashed border-line hover:border-ivory/30'
        }`}
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-line font-serif text-2xl text-bronze">
          ∗
        </span>
        <span className="flex-1">
          <span className="block font-serif text-2xl">不指定設計師</span>
          <span className="mt-1 block text-xs text-warm">
            由店內安排當天有空檔的設計師，選擇最多
            {anyNext && `・最快 ${formatShortDate(anyNext)}`}
          </span>
        </span>
      </button>
    </div>
  )
}

const SLOT_LABEL = {
  available: '可預約',
  booked: '已預約',
  short: '時間不足',
  past: '已過',
}

function TimeStep({ stylistId, date, service, value, onSelect }) {
  const slots = useMemo(() => daySlots(stylistId, date, service), [stylistId, date, service])
  const [hover, setHover] = useState(null)
  const need = slotsNeeded(service)
  const focus = hover ?? value
  const inRange = (h) => focus !== null && h >= focus && h < focus + need

  return (
    <>
      <p className="mb-6 border-l-2 border-bronze pl-4 text-sm leading-relaxed text-warm">
        {service.name}需 {service.duration} 分鐘，會連續佔用 <span className="text-ivory">{need}</span> 個時段。
        <br className="hidden sm:block" />
        後續時段已被預約或超過 20:00 打烊的開始時間，將標示為「時間不足」。
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
        {slots.map(({ hour, status }) => {
          const available = status === 'available'
          const selected = value === hour
          const highlight = inRange(hour) && slots.find((s) => s.hour === focus)?.status === 'available'
          return (
            <button
              key={hour}
              disabled={!available}
              onClick={() => onSelect(hour)}
              onMouseEnter={() => available && setHover(hour)}
              onMouseLeave={() => setHover(null)}
              aria-pressed={selected}
              className={`relative flex flex-col items-center border py-4 transition-all duration-200 ${
                selected
                  ? 'border-bronze bg-bronze text-noir'
                  : highlight
                    ? 'border-bronze/70 bg-bronze/15'
                    : available
                      ? 'border-line hover:border-bronze'
                      : 'border-line/50 bg-coal text-mute'
              }`}
            >
              <span className={`font-serif text-2xl ${!available && !highlight ? 'opacity-50' : ''}`}>{formatHour(hour)}</span>
              <span
                className={`mt-1 text-[11px] tracking-widest ${
                  selected ? 'text-noir/80' : highlight && !available ? 'text-bronze' : available ? 'text-bronze' : 'text-mute'
                }`}
              >
                {selected ? '已選擇' : highlight && hour !== focus ? '服務中' : SLOT_LABEL[status]}
              </span>
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {value !== null && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 text-sm text-warm"
          >
            預計服務時間 <span className="font-serif text-xl text-ivory">{formatHour(value)} – {endTime(value, service.duration)}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </>
  )
}

function validate(form) {
  const e = {}
  if (!form.name.trim()) e.name = '請填寫姓名'
  if (!form.phone.trim()) e.phone = '請填寫手機號碼'
  else if (!/^09\d{8}$/.test(form.phone.replace(/[\s-]/g, ''))) e.phone = '請輸入 09 開頭的 10 碼手機號碼'
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email 格式不正確'
  if (!form.firstVisit) e.firstVisit = '請選擇是否首次到店'
  return e
}

function FieldError({ msg }) {
  return msg ? <p className="mt-2 text-xs text-red-300/90">{msg}</p> : null
}

function InfoStep({ form, setForm, errors }) {
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <label className="block">
        <span className="text-xs tracking-[0.25em] text-warm">
          姓名 <span className="text-bronze">*</span>
        </span>
        <input className="field" value={form.name} onChange={set('name')} placeholder="王先生" autoComplete="name" />
        <FieldError msg={errors.name} />
      </label>
      <label className="block">
        <span className="text-xs tracking-[0.25em] text-warm">
          手機號碼 <span className="text-bronze">*</span>
        </span>
        <input
          className="field"
          value={form.phone}
          onChange={set('phone')}
          placeholder="0912345678"
          inputMode="tel"
          autoComplete="tel"
          maxLength={12}
        />
        <FieldError msg={errors.phone} />
      </label>
      <label className="block sm:col-span-2">
        <span className="text-xs tracking-[0.25em] text-warm">Email</span>
        <input
          className="field"
          value={form.email}
          onChange={set('email')}
          placeholder="選填，用於寄送預約確認"
          type="email"
          autoComplete="email"
        />
        <FieldError msg={errors.email} />
      </label>

      <fieldset className="sm:col-span-2">
        <legend className="text-xs tracking-[0.25em] text-warm">
          是否首次到店 <span className="text-bronze">*</span>
        </legend>
        <div className="mt-4 flex gap-3">
          {['是，第一次來', '否，來過了'].map((opt, i) => {
            const v = i === 0 ? 'yes' : 'no'
            const active = form.firstVisit === v
            return (
              <button
                key={v}
                type="button"
                onClick={() => setForm((f) => ({ ...f, firstVisit: v }))}
                aria-pressed={active}
                className={`flex-1 border px-4 py-3 text-sm transition-all sm:flex-none sm:px-8 ${
                  active ? 'border-bronze bg-bronze text-noir' : 'border-line text-warm hover:border-ivory/30'
                }`}
              >
                {opt}
              </button>
            )
          })}
        </div>
        <FieldError msg={errors.firstVisit} />
      </fieldset>

      <label className="block sm:col-span-2">
        <span className="flex justify-between text-xs tracking-[0.25em] text-warm">
          備註<span className="text-mute">{form.note.length} / 200</span>
        </span>
        <textarea
          className="field resize-none"
          rows={3}
          maxLength={200}
          value={form.note}
          onChange={set('note')}
          placeholder="想要的髮型、頭皮狀況、參考照片會用 LINE 傳送…"
        />
      </label>
    </div>
  )
}

/* ---------- 主頁面 ---------- */

export default function Booking() {
  const [params] = useSearchParams()
  const initService = getService(params.get('service')) ? params.get('service') : null
  const initStylist = getStylist(params.get('stylist')) ? params.get('stylist') : null

  const [step, setStep] = useState(initService ? 2 : 1)
  const [serviceId, setServiceId] = useState(initService)
  const [stylistId, setStylistId] = useState(initStylist)
  const [date, setDate] = useState(null)
  const [hour, setHour] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [conflict, setConflict] = useState(false)
  const topRef = useRef(null)

  const service = getService(serviceId)
  const stylist = stylistId && stylistId !== ANY ? getStylist(stylistId) : null

  // 可前往的最遠步驟
  const maxStep = !serviceId ? 1 : !stylistId ? 2 : !date ? 3 : hour === null ? 4 : 6

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [step, result])

  const getStatus = useCallback((key) => dateStatus(stylistId, key, service), [stylistId, service])

  const chooseService = (id) => {
    if (id !== serviceId) {
      setServiceId(id)
      setDate(null)
      setHour(null)
    }
  }
  const chooseStylist = (id) => {
    if (id !== stylistId) {
      setStylistId(id)
      setDate(null)
      setHour(null)
    }
  }
  const chooseDate = (key) => {
    if (key !== date) {
      setDate(key)
      setHour(null)
    }
  }

  // 若從網址帶入的設計師在換服務後沒有空檔，交由使用者重選
  const canNext = { 1: !!serviceId, 2: !!stylistId, 3: !!date, 4: hour !== null, 5: true }[step]

  const next = () => {
    if (step === 5) {
      const e = validate(form)
      setErrors(e)
      if (Object.keys(e).length) return
    }
    setStep((s) => Math.min(6, s + 1))
  }

  const confirm = () => {
    const assigned = stylistId === ANY ? assignStylist(date, hour, service) : stylist
    // 確認前再檢查一次空檔，避免同一時段重複預約
    const stillFree = assigned && daySlots(assigned.id, date, service).find((s) => s.hour === hour)?.status === 'available'
    if (!stillFree) {
      setConflict(true)
      setHour(null)
      setStep(4)
      return
    }
    const booking = {
      id: generateBookingId(date),
      serviceId,
      stylistId: assigned.id,
      assigned: stylistId === ANY,
      date,
      startHour: hour,
      slots: slotsNeeded(service),
      customer: { ...form, phone: form.phone.replace(/[\s-]/g, '') },
      createdAt: new Date().toISOString(),
    }
    saveBooking(booking)
    setResult(booking)
  }

  const reset = () => {
    setResult(null)
    setStep(1)
    setServiceId(null)
    setStylistId(null)
    setDate(null)
    setHour(null)
    setForm(EMPTY_FORM)
    setErrors({})
  }

  if (result) return <Success booking={result} onReset={reset} topRef={topRef} />

  return (
    <section className="min-h-screen pt-28 pb-24 md:pt-36" ref={topRef}>
      <div className="container-x scroll-mt-28">
        <div className="flex flex-col gap-8 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <span className="font-serif text-lg italic text-bronze">05</span>
              <span className="h-px w-12 bg-bronze/50" />
            </div>
            <h1 className="display mt-4 text-5xl md:text-6xl">線上預約</h1>
          </div>
          <Stepper step={step} maxStep={maxStep} onJump={setStep} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 1 && (
                  <>
                    <StepHeading index={1} title="選擇服務項目" />
                    <ServiceStep value={serviceId} onSelect={chooseService} />
                  </>
                )}
                {step === 2 && (
                  <>
                    <StepHeading index={2} title="選擇設計師" />
                    <StylistStep value={stylistId} service={service} onSelect={chooseStylist} />
                  </>
                )}
                {step === 3 && (
                  <>
                    <StepHeading
                      index={3}
                      title="選擇日期"
                      hint={stylist ? `${stylist.name} 的可預約日期` : '所有設計師的可預約日期'}
                    />
                    <div className="max-w-xl">
                      <Calendar value={date} onChange={chooseDate} getStatus={getStatus} />
                    </div>
                  </>
                )}
                {step === 4 && (
                  <>
                    <StepHeading index={4} title="選擇時段" hint={formatDate(date)} />
                    {conflict && (
                      <p className="mb-6 border border-red-300/30 bg-red-300/5 px-4 py-3 text-sm text-red-200/90">
                        剛剛選的時段已被預約，請重新選擇。
                      </p>
                    )}
                    <TimeStep
                      stylistId={stylistId}
                      date={date}
                      service={service}
                      value={hour}
                      onSelect={(h) => {
                        setHour(h)
                        setConflict(false)
                      }}
                    />
                  </>
                )}
                {step === 5 && (
                  <>
                    <StepHeading index={5} title="填寫顧客資料" />
                    <InfoStep form={form} setForm={setForm} errors={errors} />
                  </>
                )}
                {step === 6 && (
                  <>
                    <StepHeading index={6} title="確認預約內容" hint="請確認以下資訊無誤" />
                    <ConfirmDetails
                      service={service}
                      stylistLabel={stylist ? `${stylist.name}（${stylist.title}）` : '不指定，由店內安排'}
                      date={date}
                      hour={hour}
                      form={form}
                    />
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex items-center justify-between border-t border-line pt-8">
              {step > 1 ? (
                <button onClick={() => setStep(step - 1)} className="text-sm tracking-[0.25em] text-warm hover:text-ivory">
                  ← 上一步
                </button>
              ) : (
                <span />
              )}
              {step < 6 ? (
                <button onClick={next} disabled={!canNext} className="btn-gold disabled:bg-graphite disabled:text-mute">
                  下一步
                </button>
              ) : (
                <button onClick={confirm} className="btn-gold">
                  確認預約
                </button>
              )}
            </div>
          </div>

          {/* 預約摘要 */}
          <aside className="lg:col-span-4">
            <div className="border border-line bg-coal p-6 lg:sticky lg:top-28 md:p-8">
              <h2 className="eyebrow">預約摘要</h2>
              <dl className="mt-4">
                <SummaryRow label="服務">{service && <span className="font-serif text-lg">{service.name}</span>}</SummaryRow>
                <SummaryRow label="設計師">
                  {stylistId && <span className="font-serif text-lg">{stylist ? stylist.name : '不指定'}</span>}
                </SummaryRow>
                <SummaryRow label="日期">{date && formatShortDate(date)}</SummaryRow>
                <SummaryRow label="時間">
                  {hour !== null && service && (
                    <span className="font-serif text-lg">
                      {formatHour(hour)} – {endTime(hour, service.duration)}
                    </span>
                  )}
                </SummaryRow>
                <SummaryRow label="服務時間">{service && formatDuration(service.duration)}</SummaryRow>
              </dl>
              <div className="mt-6 flex items-baseline justify-between">
                <span className="text-xs tracking-[0.25em] text-mute">預約金額</span>
                <span className="font-serif text-3xl text-bronze">{service ? formatPrice(service.price) : '—'}</span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-mute">現場付款，接受現金與信用卡。</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

function ConfirmDetails({ service, stylistLabel, date, hour, form, bookingId }) {
  const rows = [
    bookingId && ['預約編號', <span key="id" className="font-serif text-xl tracking-wider text-bronze">{bookingId}</span>],
    ['預約服務', service.name],
    ['設計師', stylistLabel],
    ['日期', formatDate(date)],
    ['時間', `${formatHour(hour)} – ${endTime(hour, service.duration)}`],
    ['預計服務時間', formatDuration(service.duration)],
    ['預約金額', <span key="price" className="font-serif text-2xl text-bronze">{formatPrice(service.price)}</span>],
  ].filter(Boolean)

  const customer = [
    ['姓名', form.name],
    ['手機', form.phone],
    ['Email', form.email || '—'],
    ['首次到店', form.firstVisit === 'yes' ? '是' : '否'],
    ['備註', form.note || '—'],
  ]

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h3 className="eyebrow">預約內容</h3>
        <dl className="mt-4">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
              <dt className="shrink-0 text-sm text-warm">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h3 className="eyebrow">顧客資料</h3>
        <dl className="mt-4">
          {customer.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
              <dt className="shrink-0 text-sm text-warm">{k}</dt>
              <dd className="text-right break-all">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

function Success({ booking, onReset, topRef }) {
  const service = getService(booking.serviceId)
  const stylist = getStylist(booking.stylistId)
  return (
    <section className="min-h-screen pt-32 pb-24 md:pt-40" ref={topRef}>
      <div className="container-x max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-bronze text-2xl text-bronze"
            >
              ✓
            </motion.div>
            <h1 className="display mt-8 text-4xl md:text-5xl">預約完成</h1>
            <p className="mt-4 text-warm">期待與你見面。預約前一天會以簡訊提醒。</p>
            <p className="mt-10 text-xs tracking-[0.3em] text-mute">預約編號</p>
            <p className="mt-2 font-serif text-4xl tracking-wider text-bronze md:text-5xl">{booking.id}</p>
          </div>

          <div className="mt-16 border border-line bg-coal p-6 md:p-10">
            <ConfirmDetails
              service={service}
              stylistLabel={`${stylist.name}（${stylist.title}）${booking.assigned ? '・店內安排' : ''}`}
              date={booking.date}
              hour={booking.startHour}
              form={booking.customer}
            />
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-line">
              回到首頁
            </Link>
            <button onClick={onReset} className="btn-gold">
              再預約一筆
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
