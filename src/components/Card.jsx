export default function Card({ children, className = '', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-surface border border-line rounded-card p-3 ${className}`}
    >
      {children}
    </div>
  )
}
