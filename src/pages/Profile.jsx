import Avatar from '../components/Avatar.jsx'
import Button from '../components/Button.jsx'
import BottomNav from '../components/BottomNav.jsx'

const pastVisits = [
  { name: 'Dr. Grace Mugisha', date: '12 Jun' },
  { name: 'Dr. Jean Habimana', date: '3 May' },
]

export default function Profile() {
  return (
    <div className="phone-shell">
      <div className="status-bar">
        <span>9:41</span>
        <span>●●● 100%</span>
      </div>
      <div className="screen-content">
        <div className="flex flex-col items-center mb-4">
          <Avatar size={64} className="mb-2.5" />
          <div className="font-display font-semibold text-base">Aline Uwase</div>
          <div className="text-[11px] text-muted">aline.uwase@email.com</div>
        </div>

        <div className="font-mono text-[10px] tracking-wide uppercase text-clay mb-1">
          Upcoming
        </div>
        <div className="border border-line rounded-card p-3 bg-surface mb-4">
          <div className="font-semibold text-xs">Dr. Amara Okonjo</div>
          <div className="text-[11px] text-muted">Wed, 29 Jul · 13:45 · In clinic</div>
        </div>

        <div className="font-mono text-[10px] tracking-wide uppercase text-clay mb-1">
          Past visits
        </div>
        {pastVisits.map((v) => (
          <div key={v.name} className="flex justify-between items-center py-2.5 border-b border-line">
            <span className="text-xs font-medium">{v.name}</span>
            <span className="text-[10px] text-muted">{v.date}</span>
          </div>
        ))}

        <div className="font-mono text-[10px] tracking-wide uppercase text-clay mt-4 mb-1">
          Settings
        </div>
        <div className="space-y-2 mt-2">
          <Button variant="ghost">Notifications</Button>
          <Button variant="ghost">Payment methods</Button>
          <Button variant="ghost">Log out</Button>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
