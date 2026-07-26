import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card.jsx'
import Chip from '../components/Chip.jsx'
import Avatar from '../components/Avatar.jsx'
import BottomNav from '../components/BottomNav.jsx'

const filters = ['All', 'In clinic', 'Video']

const doctors = [
  { name: 'Dr. Amara Okonjo', meta: 'Cardiology · 12 yrs · ★ 4.9', next: 'Today, 15:15' },
  { name: 'Dr. Peter Nkusi', meta: 'Cardiology · 6 yrs · ★ 4.7', next: 'Tue, 09:00' },
  { name: 'Dr. Grace Mugisha', meta: 'Cardiology · 15 yrs · ★ 5.0', next: 'Wed, 11:00' },
]

export default function FindDoctors() {
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  return (
    <div className="phone-shell">
      <div className="status-bar">
        <span>9:41</span>
        <span>●●● 100%</span>
      </div>
      <div className="screen-content">
        <h1 className="font-display font-semibold text-xl mb-3">Find a doctor</h1>
        <input
          defaultValue="Cardiology"
          className="w-full border border-line rounded-card h-11 px-3 text-sm mb-3 bg-surface outline-pine"
        />
        <div className="flex gap-2 mb-4">
          {filters.map((f) => (
            <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>
              {f}
            </Chip>
          ))}
        </div>

        <div className="space-y-2.5">
          {doctors.map((d) => (
            <Card key={d.name} className="flex gap-2.5" onClick={() => navigate('/book')}>
              <Avatar size={52} />
              <div className="flex-1">
                <div className="font-semibold text-[13px]">{d.name}</div>
                <div className="text-[11px] text-muted mb-1">{d.meta}</div>
                <div className="font-mono text-[10px] text-pine">Next: {d.next}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
