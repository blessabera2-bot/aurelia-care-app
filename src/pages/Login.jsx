import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'

export default function Login() {
  const navigate = useNavigate()

  return (
    <div className="phone-shell bg-pine-dark">
      <div className="status-bar text-white">
        <span>9:41</span>
        <span>●●● 100%</span>
      </div>
      <div className="screen-content flex flex-col justify-center text-white">
        <div className="font-mono text-[10px] tracking-wide text-[#d7c9a8] mb-1">
          AURELIA CARE
        </div>
        <h1 className="font-display font-semibold text-2xl leading-tight mb-1">
          Considered
          <br />
          healthcare.
        </h1>
        <p className="text-xs text-[#cfd8d0] mb-7">On your schedule, in a quiet room.</p>

        <form
          className="bg-white rounded-2xl p-4 text-ink"
          onSubmit={(e) => {
            e.preventDefault()
            navigate('/home')
          }}
        >
          <label className="text-[10px] font-semibold text-muted">EMAIL</label>
          <input
            type="email"
            defaultValue="you@email.com"
            className="w-full border border-line rounded-lg h-11 px-3 text-sm mt-1 mb-3 outline-pine"
          />
          <label className="text-[10px] font-semibold text-muted">PASSWORD</label>
          <input
            type="password"
            defaultValue="password123"
            className="w-full border border-line rounded-lg h-11 px-3 text-sm mt-1 mb-4 outline-pine"
          />
          <Button variant="primary">Log in</Button>
          <p className="text-center text-[11px] text-muted mt-3.5">
            New here? <span className="text-pine font-semibold">Create an account</span>
          </p>
        </form>
      </div>
    </div>
  )
}
