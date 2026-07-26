export default function Chip({ children, active = false, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border text-xs font-medium px-3 py-1.5 transition-colors ${
        active ? 'bg-pine text-white border-pine' : 'border-line text-ink'
      } ${className}`}
    >
      {children}
    </button>
  )
}
