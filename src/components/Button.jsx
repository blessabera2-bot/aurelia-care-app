export default function Button({ children, variant = 'primary', onClick, className = '' }) {
  const base = 'w-full rounded-card text-center font-semibold text-sm py-3 transition-opacity active:opacity-70'
  const styles = {
    primary: 'bg-pine text-white',
    ghost: 'border border-line text-ink text-left pl-4',
  }
  return (
    <button onClick={onClick} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  )
}
