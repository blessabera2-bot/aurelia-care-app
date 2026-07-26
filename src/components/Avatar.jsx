export default function Avatar({ size = 42, className = '' }) {
  return (
    <div
      className={`rounded-full flex-shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, #c9d8ce, #8fa89a)',
      }}
    />
  )
}
