import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Chip from '../components/Chip.jsx'
import Button from '../components/Button.jsx'

const dates = [
  { day: 'Wed', num: 29 },
  { day: 'Thu', num: 30 },
  { day: 'Fri', num: 31 },
  { day: 'Sat', num: 1 },
]

const times = ['9:00', '13:45', '15:15', '16:00', '16:30', '17:20']

export default function BookAppointment() {
  const [selectedDate, setSelectedDate] = useState(29)
  const [selectedTime, setSelectedTime] = useState('13:45')
  const navigate = useNavigate()

  return (
    <div className="phone-shell">
      <div className="status-bar">
        <span>9:41</span>
        <span>●●● 100%</span>
      </div>
      <div className="screen-content flex flex-col">
        <div className="flex items-center gap-2.5 mb-3.5">
          <button onClick={() => navigate(-1)} className="text-base">
            ←
          </button>
          <span className="font-semibold text-[13px]">Step 2 of 4 · Time</span>
        </div>

        <div className="flex gap-1.5 mb-5">
          <div className="flex-1 h-1 rounded bg-pine" />
          <div className="flex-1 h-1 rounded bg-pine" />
          <div className="flex-1 h-1 rounded bg-line" />
          <div className="flex-1 h-1 rounded bg-line" />
        </div>

        <div className="font-mono text-[10px] tracking-wide uppercase text-clay mb-2">
          When suits you?
        </div>
        <div className="flex gap-1.5 mb-4">
          {dates.map((d) => (
            <button
              key={d.num}
              onClick={() => setSelectedDate(d.num)}
              className={`w-[42px] py-2 rounded-card border text-center ${
                selectedDate === d.num ? 'bg-pine text-white border-pine' : 'border-line'
              }`}
            >
              <div className="text-[9px] opacity-80">{d.day}</div>
              <div className="font-bold text-[13px]">{d.num}</div>
            </button>
          ))}
        </div>

        <div className="font-mono text-[10px] tracking-wide uppercase text-clay mb-2">
          Available times
        </div>
        <div className="grid grid-cols-3 gap-2 mb-6 font-mono text-[11px]">
          {times.map((t) => (
            <Chip key={t} active={selectedTime === t} onClick={() => setSelectedTime(t)} className="text-center justify-center">
              {t}
            </Chip>
          ))}
        </div>

        <div className="mt-auto">
          <Button variant="primary" onClick={() => navigate('/confirm')}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
