import { useNavigate, useLocation } from 'react-router-dom'

const items = [
  { label: 'Home', path: '/home' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Book', path: '/book' },
  { label: 'Visits', path: '/profile' },
  { label: 'Profile', path: '/profile' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="flex-shrink-0 h-[66px] bg-surface border-t border-line flex items-center px-2">
      {items.map((item) => {
        const active = location.pathname === item.path
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className="flex-1 flex flex-col items-center gap-1"
          >
            <div className={`w-[18px] h-[18px] rounded-md ${active ? 'bg-pine' : 'bg-line'}`} />
            <span className={`text-[9px] font-medium ${active ? 'text-pine' : 'text-muted'}`}>
              {item.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
