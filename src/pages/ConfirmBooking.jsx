import { useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar.jsx'
import Button from '../components/Button.jsx'

const rows = [
  { label: 'Date', value: 'Wed, 29 Jul' },
  { label: 'Time', value: '13:45' },
  { label: 'Type', value: 'In clinic' },
  { label: 'Location', value: 'Aurelia · Kimihurura' },
]

export default function ConfirmBooking() {
  const navigate = useNavigate()

  return (
    <div className="phone-shell">
      <div className="status-bar">
        <span>9:41</span>
        <span>●●● 100%</span>
      </div>
      <div className="screen-content flex flex-col">
        <button onClick={() => navigate(-1)} className="font-semibold text-[13px] text-left mb-4">
          ← Confirm your visit
        </button>

        <div className="flex gap-2.5 mb-4 border border-line rounded-card p-3 bg-surface">
          <Avatar size={52} />
          <div>
            <div className="font-semibold text-[13px]">Dr. Amara Okonjo</div>
            <div className="text-[11px] text-muted">Cardiology · 12 yrs</div>
          </div>
        </div>

        {rows.map((r) => (
          <div key={r.label} className="flex justify-between text-xs py-2 border-b border-line">
            <span className="text-muted">{r.label}</span>
            <span className="font-semibold">{r.value}</span>
          </div>
        ))}

        <div className="flex justify-between items-center my-4">
          <span className="font-display font-semibold text-[15px]">Consultation</span>
          <span className="font-display font-semibold text-xl text-pine">$45</span>
        </div>
        <p className="text-[10px] text-muted mb-4">Covered by most insurance plans.</p>

        <div className="mt-auto">
          <Button variant="primary" onClick={() => navigate('/profile')}>
            Confirm booking
          </Button>
        </div>
      </div>
    </div>
  )
}
