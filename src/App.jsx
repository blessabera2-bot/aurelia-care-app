import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import FindDoctors from './pages/FindDoctors.jsx'
import BookAppointment from './pages/BookAppointment.jsx'
import ConfirmBooking from './pages/ConfirmBooking.jsx'
import Profile from './pages/Profile.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/doctors" element={<FindDoctors />} />
      <Route path="/book" element={<BookAppointment />} />
      <Route path="/confirm" element={<ConfirmBooking />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}
