import { useState } from 'react'

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function HVACIcon({ size = 44, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  )
}

function DropIcon({ size = 44, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  )
}

function BoltIcon({ size = 44, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function CheckIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function ArrowLeft({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  )
}

function LeafIcon({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" strokeWidth="0">
      <path d="M17 8C8 10 5.9 16.17 3.82 21 2.7 23.2 4 22 5 21c1-1 3-2 5.42-1.68C13.67 19.73 18 16 19 9l3-4-5 3z" />
    </svg>
  )
}

function LockIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function ShieldIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function MapPinIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

// ─── Static Data ──────────────────────────────────────────────────────────────

const TRADES = [
  { id: 'hvac', label: 'Heating & Cooling', sub: 'AC, Furnace, Heat Pumps', Icon: HVACIcon },
  { id: 'plumbing', label: 'Plumbing', sub: 'Leaks, Drains, Water Heaters', Icon: DropIcon },
  { id: 'electrical', label: 'Electrical', sub: 'Outlets, Panels, Lighting', Icon: BoltIcon },
]

const PROBLEMS = {
  hvac: [
    { id: 'ac-warm', label: 'AC blowing warm air', urgent: true },
    { id: 'ac-off', label: "AC won't turn on", urgent: true },
    { id: 'ac-noise', label: 'Strange noises from unit' },
    { id: 'furnace', label: 'Furnace not heating', urgent: true },
    { id: 'smell', label: 'Strange smell from vents', urgent: true },
    { id: 'bills', label: 'High energy bills' },
    { id: 'tune', label: 'Annual tune-up / maintenance' },
    { id: 'new-install', label: 'New system installation' },
  ],
  plumbing: [
    { id: 'leak', label: 'Leaky faucet or pipe' },
    { id: 'clog', label: 'Clogged drain' },
    { id: 'water-heater', label: 'Water heater not working', urgent: true },
    { id: 'toilet', label: 'Running / overflowing toilet' },
    { id: 'pressure', label: 'Low water pressure' },
    { id: 'burst', label: 'Burst pipe (emergency)', urgent: true },
    { id: 'fixture', label: 'Fixture installation' },
  ],
  electrical: [
    { id: 'outlet', label: 'Outlet not working' },
    { id: 'flicker', label: 'Flickering lights' },
    { id: 'breaker', label: 'Circuit breaker tripping', urgent: true },
    { id: 'no-power', label: 'No power to a room', urgent: true },
    { id: 'fixture', label: 'Light fixture installation' },
    { id: 'panel', label: 'Panel / box upgrade' },
    { id: 'ev', label: 'EV charger installation' },
  ],
}

const DAYS = [
  {
    id: 'd1', day: 'Mon', date: 'Jun 30', ecoArea: 'Farragut',
    times: [
      { id: 't1a', label: '8:00–10:00 AM', eco: true },
      { id: 't1b', label: '10:00 AM–12:00 PM' },
      { id: 't1c', label: '2:00–4:00 PM', booked: true },
    ],
  },
  {
    id: 'd2', day: 'Tue', date: 'Jul 1',
    times: [
      { id: 't2a', label: '8:00–10:00 AM', booked: true },
      { id: 't2b', label: '12:00–2:00 PM' },
      { id: 't2c', label: '4:00–6:00 PM' },
    ],
  },
  {
    id: 'd3', day: 'Wed', date: 'Jul 2', ecoArea: 'Oak Ridge',
    times: [
      { id: 't3a', label: '8:00–10:00 AM' },
      { id: 't3b', label: '10:00 AM–12:00 PM', eco: true },
      { id: 't3c', label: '2:00–4:00 PM', booked: true },
      { id: 't3d', label: '4:00–6:00 PM' },
    ],
  },
  {
    id: 'd4', day: 'Thu', date: 'Jul 3',
    times: [
      { id: 't4a', label: '10:00 AM–12:00 PM' },
      { id: 't4b', label: '2:00–4:00 PM' },
    ],
  },
  {
    id: 'd5', day: 'Fri', date: 'Jul 4', ecoArea: 'West Knoxville',
    times: [
      { id: 't5a', label: '8:00–10:00 AM', eco: true },
      { id: 't5b', label: '10:00 AM–12:00 PM', booked: true },
    ],
  },
  {
    id: 'd6', day: 'Sat', date: 'Jul 5',
    times: [
      { id: 't6a', label: '8:00–10:00 AM' },
      { id: 't6b', label: '10:00 AM–12:00 PM' },
    ],
  },
]

// ─── Progress Bar ─────────────────────────────────────────────────────────────

const STEPS = ['Trade', 'Problem', 'Time Slot', 'Confirm']

function ProgressBar({ step }) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between relative">
        {/* Connecting line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 z-0" />
        <div
          className="absolute top-4 left-0 h-0.5 bg-pioneer-orange z-0 step-line"
          style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
        />

        {STEPS.map((label, i) => {
          const num = i + 1
          const done = num < step
          const active = num === step
          return (
            <div key={label} className="flex flex-col items-center z-10 gap-1.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300"
                style={{
                  background: done || active ? '#F2680A' : 'white',
                  borderColor: done || active ? '#F2680A' : '#D1D5DB',
                  color: done || active ? 'white' : '#9CA3AF',
                }}
              >
                {done ? <CheckIcon size={15} /> : num}
              </div>
              <span
                className="text-xs font-medium hidden sm:block"
                style={{ color: active ? '#F2680A' : done ? '#6B7280' : '#9CA3AF' }}
              >
                {label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Step 1: Trade Selection ───────────────────────────────────────────────────

function StepTrade({ onSelect }) {
  return (
    <div className="fade-in">
      <h2 className="text-2xl font-bold text-gray-900 mb-1">What can we help you with?</h2>
      <p className="text-gray-500 mb-6">Select the service you need.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {TRADES.map(({ id, label, sub, Icon }) => (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className="card-hover bg-white rounded-2xl border-2 border-gray-100 p-6 flex flex-col items-center text-center gap-3 cursor-pointer group"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-150 group-hover:bg-pioneer-orange"
              style={{ background: '#FEF0E7' }}
            >
              <span className="group-hover:[&>svg]:stroke-white transition-all">
                <Icon size={36} color="#F2680A" />
              </span>
            </div>
            <div>
              <div className="font-bold text-gray-900 text-base">{label}</div>
              <div className="text-sm text-gray-500 mt-0.5">{sub}</div>
            </div>
            <div
              className="mt-1 text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: '#FEF0E7', color: '#F2680A' }}
            >
              Select →
            </div>
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-gray-400 mt-6">
        Need emergency service?{' '}
        <a href="tel:+18659999999" className="text-pioneer-orange font-semibold hover:underline">
          Call (865) 999-9999
        </a>
      </p>
    </div>
  )
}

// ─── Step 2: Problem Selection ─────────────────────────────────────────────────

function StepProblem({ trade, onSelect, onBack }) {
  const problems = PROBLEMS[trade] || []
  const tradeInfo = TRADES.find(t => t.id === trade)

  return (
    <div className="fade-in">
      <button onClick={onBack} className="flex items-center gap-1.5 text-gray-400 hover:text-gray-700 text-sm mb-4 transition-colors">
        <ArrowLeft size={14} /> Back
      </button>

      <h2 className="text-2xl font-bold text-gray-900 mb-1">What's the issue?</h2>
      <p className="text-gray-500 mb-6">
        {tradeInfo?.label} — pick the closest description.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {problems.map(({ id, label, urgent }) => (
          <button
            key={id}
            onClick={() => onSelect({ id, label, urgent })}
            className="card-hover flex items-center justify-between gap-3 bg-white border-2 border-gray-100 rounded-xl px-4 py-3.5 text-left group cursor-pointer"
          >
            <span className="font-medium text-gray-800 text-sm">{label}</span>
            <div className="flex items-center gap-2 flex-shrink-0">
              {urgent && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-600">
                  Urgent
                </span>
              )}
              <span className="text-gray-300 group-hover:text-pioneer-orange transition-colors">›</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Step 3: Time Slot Selection ───────────────────────────────────────────────

function StepSlot({ onSelect, onBack }) {
  const [selected, setSelected] = useState(null)

  const handleConfirm = () => {
    if (selected) onSelect(selected)
  }

  return (
    <div className="fade-in">
      <button onClick={onBack} className="flex items-center gap-1.5 text-gray-400 hover:text-gray-700 text-sm mb-4 transition-colors">
        <ArrowLeft size={14} /> Back
      </button>

      <h2 className="text-2xl font-bold text-gray-900 mb-1">Choose your time slot</h2>
      <p className="text-gray-500 mb-3">
        Slots marked with a leaf save you <span className="font-semibold text-green-600">$10</span> — our truck is already heading that way.
      </p>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-5 text-xs">
        <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium border border-green-200">
          <LeafIcon size={12} /> Eco-Friendly — $10 off
        </div>
        <div className="flex items-center gap-1.5 bg-white text-gray-600 px-2.5 py-1 rounded-full border border-gray-200">
          Available
        </div>
        <div className="flex items-center gap-1.5 bg-gray-50 text-gray-400 px-2.5 py-1 rounded-full border border-gray-100">
          Booked
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="overflow-x-auto pb-2 -mx-1 px-1">
        <div className="flex gap-3 min-w-max sm:min-w-0 sm:grid sm:grid-cols-3">
          {DAYS.map(day => (
            <div key={day.id} className="bg-white rounded-2xl border border-gray-100 p-3 w-40 sm:w-auto flex-shrink-0">
              {/* Day header */}
              <div className="mb-2.5 text-center">
                <div className="font-bold text-gray-800 text-sm">{day.day}</div>
                <div className="text-xs text-gray-400">{day.date}</div>
                {day.ecoArea && (
                  <div className="mt-1 text-xs text-green-600 font-medium flex items-center justify-center gap-0.5">
                    <MapPinIcon size={11} /> {day.ecoArea}
                  </div>
                )}
              </div>

              {/* Time chips */}
              <div className="flex flex-col gap-1.5">
                {day.times.map(slot => {
                  const isSelected = selected?.slotId === slot.id
                  const isBooked = slot.booked

                  if (isBooked) {
                    return (
                      <div
                        key={slot.id}
                        className="slot-chip text-center text-xs px-2 py-1.5 rounded-lg bg-gray-50 text-gray-300 line-through cursor-not-allowed"
                      >
                        {slot.label}
                      </div>
                    )
                  }

                  if (slot.eco) {
                    return (
                      <button
                        key={slot.id}
                        onClick={() => setSelected({ slotId: slot.id, day: day.day, date: day.date, time: slot.label, eco: true })}
                        className="slot-chip text-center text-xs px-2 py-1.5 rounded-lg border font-medium flex items-center justify-center gap-1 cursor-pointer"
                        style={{
                          background: isSelected ? '#16A34A' : '#F0FDF4',
                          borderColor: isSelected ? '#16A34A' : '#86EFAC',
                          color: isSelected ? 'white' : '#16A34A',
                        }}
                      >
                        <LeafIcon size={11} /> {slot.label}
                      </button>
                    )
                  }

                  return (
                    <button
                      key={slot.id}
                      onClick={() => setSelected({ slotId: slot.id, day: day.day, date: day.date, time: slot.label, eco: false })}
                      className="slot-chip text-center text-xs px-2 py-1.5 rounded-lg border font-medium cursor-pointer"
                      style={{
                        background: isSelected ? '#F2680A' : 'white',
                        borderColor: isSelected ? '#F2680A' : '#E5E7EB',
                        color: isSelected ? 'white' : '#374151',
                      }}
                    >
                      {slot.label}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selection summary + confirm */}
      {selected && (
        <div className="mt-5 p-4 rounded-xl border border-pioneer-orange bg-pioneer-orange-light flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 fade-in">
          <div>
            <div className="font-semibold text-gray-900 text-sm">
              {selected.day}, {selected.date} · {selected.time}
            </div>
            {selected.eco ? (
              <div className="text-green-600 text-xs font-medium mt-0.5 flex items-center gap-1">
                <LeafIcon size={11} /> Eco-Friendly Slot — $10 off your diagnostic fee
              </div>
            ) : (
              <div className="text-gray-500 text-xs mt-0.5">Standard diagnostic fee applies</div>
            )}
          </div>
          <button
            onClick={handleConfirm}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-white text-sm transition-all hover:opacity-90 active:scale-95"
            style={{ background: '#F2680A' }}
          >
            Lock This Slot →
          </button>
        </div>
      )}
    </div>
  )
}

// ─── Step 4: Confirm & Pay ─────────────────────────────────────────────────────

function StepConfirm({ booking, onBack, onSubmit }) {
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '',
    address: '', city: '', zip: '',
    card: '', expiry: '', cvv: '',
  })
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const fmtCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const fmtExpiry = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  }
  const fmtPhone = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 10)
    if (d.length >= 7) return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
    if (d.length >= 4) return `(${d.slice(0, 3)}) ${d.slice(3)}`
    if (d.length > 0) return `(${d}`
    return d
  }

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a 10-digit number'
    if (!form.email.includes('@')) e.email = 'Enter a valid email'
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (form.card.replace(/\s/g, '').length < 16) e.card = 'Enter a 16-digit card number'
    if (form.expiry.length < 5) e.expiry = 'MM/YY'
    if (form.cvv.length < 3) e.cvv = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onSubmit(form)
  }

  const tradeInfo = TRADES.find(t => t.id === booking.trade)
  const fee = booking.slot?.eco ? 79 : 89

  const inputClass = (field) =>
    `w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all focus:ring-2 focus:ring-pioneer-orange/30 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white focus:border-pioneer-orange'
    }`

  return (
    <div className="fade-in">
      <button onClick={onBack} className="flex items-center gap-1.5 text-gray-400 hover:text-gray-700 text-sm mb-4 transition-colors">
        <ArrowLeft size={14} /> Back
      </button>

      <h2 className="text-2xl font-bold text-gray-900 mb-1">Almost there — lock your slot</h2>
      <p className="text-gray-500 mb-6">Enter your info and pay the diagnostic fee to secure your appointment.</p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 flex flex-col gap-4">
          {/* Contact */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 text-sm mb-3 uppercase tracking-wider">Contact Info</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <input placeholder="First name" value={form.firstName}
                  onChange={set('firstName')} className={inputClass('firstName')} />
                {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <input placeholder="Last name" value={form.lastName}
                  onChange={set('lastName')} className={inputClass('lastName')} />
                {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
              </div>
            </div>
            <div className="mb-3">
              <input placeholder="(865) 555-1234" value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: fmtPhone(e.target.value) }))}
                className={inputClass('phone')} />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
            <div>
              <input placeholder="Email address" type="email" value={form.email}
                onChange={set('email')} className={inputClass('email')} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
          </div>

          {/* Service Address */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 text-sm mb-3 uppercase tracking-wider">Service Address</h3>
            <div className="mb-3">
              <input placeholder="Street address" value={form.address}
                onChange={set('address')} className={inputClass('address')} />
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input placeholder="City" value={form.city}
                  onChange={set('city')} className={inputClass('city')} />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>
              <input placeholder="ZIP" value={form.zip}
                onChange={e => setForm(f => ({ ...f, zip: e.target.value.replace(/\D/g, '').slice(0, 5) }))}
                className={inputClass('zip')} />
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 text-sm mb-3 uppercase tracking-wider flex items-center gap-1.5">
              <LockIcon size={13} /> Secure Payment
            </h3>
            <div className="mb-3">
              <input
                placeholder="Card number"
                value={form.card}
                onChange={e => setForm(f => ({ ...f, card: fmtCard(e.target.value) }))}
                className={inputClass('card')}
                maxLength={19}
              />
              {errors.card && <p className="text-red-500 text-xs mt-1">{errors.card}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  placeholder="MM/YY"
                  value={form.expiry}
                  onChange={e => setForm(f => ({ ...f, expiry: fmtExpiry(e.target.value) }))}
                  className={inputClass('expiry')}
                  maxLength={5}
                />
                {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
              </div>
              <div>
                <input
                  placeholder="CVV"
                  value={form.cvv}
                  onChange={e => setForm(f => ({ ...f, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                  className={inputClass('cvv')}
                  maxLength={4}
                />
                {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
              </div>
            </div>
            <p className="flex items-center gap-1 text-gray-400 text-xs mt-3">
              <ShieldIcon size={12} /> Secured by Stripe · 256-bit SSL encryption
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-98 flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(135deg, #F2680A 0%, #D45A06 100%)' }}
          >
            <LockIcon size={16} /> Book Now — Lock My Slot
          </button>
          <p className="text-center text-xs text-gray-400">
            You won't be charged until a technician is confirmed. Cancel free up to 2 hours before.
          </p>
        </form>

        {/* Right: Booking Summary */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-4">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider mb-4">Booking Summary</h3>

            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#FEF0E7' }}>
                  {tradeInfo && <tradeInfo.Icon size={20} color="#F2680A" />}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{tradeInfo?.label}</div>
                  <div className="text-gray-500 text-xs">{booking.problem?.label}</div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <div className="text-xs text-gray-400 mb-1">Appointment</div>
                <div className="font-semibold text-gray-800 text-sm">
                  {booking.slot?.day}, {booking.slot?.date}
                </div>
                <div className="text-gray-500 text-sm">{booking.slot?.time}</div>
              </div>

              {booking.slot?.eco && (
                <div className="rounded-xl p-3 flex items-start gap-2"
                  style={{ background: '#F0FDF4', border: '1px solid #86EFAC' }}>
                  <LeafIcon size={14} />
                  <div>
                    <div className="text-green-700 font-semibold text-xs">Eco-Friendly Slot</div>
                    <div className="text-green-600 text-xs">Our truck is already heading that way — you save $10.</div>
                  </div>
                </div>
              )}

              <div className="border-t border-gray-100 pt-3 flex flex-col gap-1.5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Diagnostic fee</span>
                  <span>$89</span>
                </div>
                {booking.slot?.eco && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Eco-Friendly discount</span>
                    <span>-$10</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-gray-900 text-base pt-1 border-t border-gray-100">
                  <span>Due today</span>
                  <span>${fee}</span>
                </div>
              </div>

              <div className="rounded-xl p-3 bg-gray-50 text-xs text-gray-500 flex flex-col gap-1">
                <div className="flex items-center gap-1.5 font-medium text-gray-700">
                  <ShieldIcon size={12} /> Pioneer Guarantee
                </div>
                <div>Licensed & insured technician. Same-day diagnosis on selected issues. No hidden fees.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Success Screen ────────────────────────────────────────────────────────────

function SuccessScreen({ booking, customer }) {
  const fee = booking.slot?.eco ? 79 : 89
  const tradeInfo = TRADES.find(t => t.id === booking.trade)
  const confirmNum = `PHS-${Math.floor(10000 + Math.random() * 90000)}`

  return (
    <div className="fade-in flex flex-col items-center text-center py-6">
      {/* Big checkmark */}
      <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
        style={{ background: '#F0FDF4', border: '3px solid #16A34A' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-1">Your slot is locked!</h2>
      <p className="text-gray-500 mb-6 max-w-md">
        A Pioneer technician is confirmed for your appointment. You'll receive a text confirmation shortly.
      </p>

      {/* Confirmation card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 w-full max-w-md text-left mb-6">
        <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-3">
          Confirmation #{confirmNum}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Service</span>
            <span className="font-medium text-gray-800">{tradeInfo?.label}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Issue</span>
            <span className="font-medium text-gray-800">{booking.problem?.label}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Date</span>
            <span className="font-medium text-gray-800">{booking.slot?.day}, {booking.slot?.date}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Time window</span>
            <span className="font-medium text-gray-800">{booking.slot?.time}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Address</span>
            <span className="font-medium text-gray-800">{customer?.address}, {customer?.city}</span>
          </div>
          <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900">
            <span>Paid today</span>
            <span>${fee}</span>
          </div>
        </div>
      </div>

      {booking.slot?.eco && (
        <div className="mb-6 p-3 rounded-xl text-sm font-medium text-green-700 flex items-center gap-2"
          style={{ background: '#F0FDF4', border: '1px solid #86EFAC' }}>
          <LeafIcon size={14} /> You saved $10 by choosing an eco-friendly slot. Thanks for helping us run efficient routes!
        </div>
      )}

      <div className="text-sm text-gray-500">
        Questions? Call us at{' '}
        <a href="tel:+18659999999" className="text-pioneer-orange font-semibold hover:underline">
          (865) 999-9999
        </a>
      </div>
    </div>
  )
}

// ─── Header ───────────────────────────────────────────────────────────────────

function Header() {
  return (
    <div className="flex items-center justify-between mb-6 pb-5 border-b border-gray-100">
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: '#F2680A' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
        <div>
          <div className="font-extrabold text-gray-900 leading-none text-lg">Pioneer</div>
          <div className="text-xs text-gray-400 leading-none mt-0.5">Home Services · Knoxville, TN</div>
        </div>
      </div>
      <a href="tel:+18659999999"
        className="hidden sm:flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl border-2 transition-colors hover:bg-pioneer-orange-light"
        style={{ borderColor: '#F2680A', color: '#F2680A' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        (865) 999-9999
      </a>
    </div>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [step, setStep] = useState(1)
  const [booking, setBooking] = useState({ trade: null, problem: null, slot: null })
  const [customer, setCustomer] = useState(null)
  const [done, setDone] = useState(false)

  const selectTrade = (trade) => {
    setBooking(b => ({ ...b, trade }))
    setStep(2)
  }

  const selectProblem = (problem) => {
    setBooking(b => ({ ...b, problem }))
    setStep(3)
  }

  const selectSlot = (slot) => {
    setBooking(b => ({ ...b, slot }))
    setStep(4)
  }

  const submitBooking = (formData) => {
    setCustomer(formData)
    setDone(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <Header />

          {!done && <ProgressBar step={step} />}

          {done ? (
            <SuccessScreen booking={booking} customer={customer} />
          ) : step === 1 ? (
            <StepTrade onSelect={selectTrade} />
          ) : step === 2 ? (
            <StepProblem
              trade={booking.trade}
              onSelect={selectProblem}
              onBack={() => setStep(1)}
            />
          ) : step === 3 ? (
            <StepSlot
              onSelect={selectSlot}
              onBack={() => setStep(2)}
            />
          ) : (
            <StepConfirm
              booking={booking}
              onBack={() => setStep(3)}
              onSubmit={submitBooking}
            />
          )}
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          © 2026 Pioneer Home Services · Licensed & Insured · Knoxville, TN
        </p>
      </div>
    </div>
  )
}
