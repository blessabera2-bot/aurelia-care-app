import { useNavigate } from 'react-router-dom'
import Card from '../components/Card.jsx'
import Chip from '../components/Chip.jsx'
import Avatar from '../components/Avatar.jsx'
import BottomNav from '../components/BottomNav.jsx'

const specialties = ['Cardiology', 'Pediatrics', 'Mental health']

const doctors = [
  { name: 'Dr. Amara Okonjo', specialty: 'Cardiology · 12 yrs' },
  { name: 'Dr. Jean Habimana', specialty: 'Pediatrics · 8 yrs' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="phone-shell">
      <div className="status-bar">
        <span>9:41</span>
        <span>●●● 100%</span>
      </div>
      <div className="screen-content">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-[11px] text-muted">Good morning</div>
            <div className="font-display font-semibold text-lg">Aline U.</div>
          </div>
          <Avatar size={38} />
        </div>

        <button
          onClick={() => navigate('/doctors')}
          className="w-full text-left border border-line rounded-card h-11 px-3 text-sm text-muted bg-surface mb-4"
        >
          🔍 Search doctors, specialties…
        </button>

        <div className="flex gap-2 mb-4 overflow-x-auto">
          {specialties.map((s, i) => (
            <Chip key={s} active={i === 0} onClick={() => navigate('/doctors')}>
              {s}
            </Chip>
          ))}
        </div>

        <div className="font-mono text-[10px] tracking-wide uppercase text-clay mb-1">
          Upcoming
        </div>
        <Card className="mb-4 flex justify-between items-center" onClick={() => navigate('/profile')}>
          <div>
            <div className="font-semibold text-[13px]">Dr. Amara Okonjo</div>
            <div className="text-[11px] text-muted">Wed, 29 Jul · 13:45 · In clinic</div>
          </div>
          <div className="w-2 h-2 rounded-full bg-clay" />
        </Card>

        <div className="font-mono text-[10px] tracking-wide uppercase text-clay mb-1">
          Recommended for you
        </div>
        <div className="space-y-2">
          {doctors.map((d) => (
            <Card key={d.name} className="flex gap-2.5 items-center" onClick={() => navigate('/book')}>
              <Avatar />
              <div>
                <div className="font-semibold text-xs">{d.name}</div>
                <div className="text-[11px] text-muted">{d.specialty}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
