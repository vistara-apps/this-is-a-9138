import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import CustomerDashboard from './pages/CustomerDashboard'
import BarberDashboard from './pages/BarberDashboard'
import BookingFlow from './pages/BookingFlow'
import BarberProfile from './pages/BarberProfile'
import AppShell from './components/AppShell'

function App() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return (
    <AppShell>
      <Routes>
        {user?.role === 'customer' ? (
          <>
            <Route path="/dashboard" element={<CustomerDashboard />} />
            <Route path="/book" element={<BookingFlow />} />
            <Route path="/barber/:id" element={<BarberProfile />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        ) : (
          <>
            <Route path="/dashboard" element={<BarberDashboard />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
      </Routes>
    </AppShell>
  )
}

export default App