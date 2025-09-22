import React from 'react'
import { useAuth } from '../context/AuthContext'
import {
  HomeIcon,
  CalendarIcon,
  UserIcon,
  Bars3Icon,
  MagnifyingGlassIcon,
  ChartBarIcon,
  CogIcon,
} from '@heroicons/react/24/outline'
import { Link, useLocation } from 'react-router-dom'

interface AppShellProps {
  children: React.ReactNode
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const customerNavItems = [
    { icon: HomeIcon, label: 'Home', path: '/dashboard' },
    { icon: MagnifyingGlassIcon, label: 'Book', path: '/book' },
    { icon: CalendarIcon, label: 'Appointments', path: '/appointments' },
    { icon: UserIcon, label: 'Profile', path: '/profile' },
  ]

  const barberNavItems = [
    { icon: HomeIcon, label: 'Dashboard', path: '/dashboard' },
    { icon: CalendarIcon, label: 'Bookings', path: '/bookings' },
    { icon: ChartBarIcon, label: 'Analytics', path: '/analytics' },
    { icon: CogIcon, label: 'Settings', path: '/settings' },
  ]

  const navItems = user?.role === 'customer' ? customerNavItems : barberNavItems

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C&C</span>
            </div>
            <h1 className="text-xl font-bold text-text-primary">Cut & Connect</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm text-text-secondary hidden sm:block">
              Welcome, {user?.firstName}
            </span>
            <button
              onClick={logout}
              className="text-sm text-text-secondary hover:text-text-primary"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 sm:pb-4">
        {children}
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border sm:hidden">
        <div className="flex">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex-1 flex flex-col items-center py-2 px-1 ${
                  isActive 
                    ? 'text-primary' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs mt-1">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden sm:block fixed left-0 top-16 bottom-0 w-64 bg-surface border-r border-border">
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:bg-bg hover:text-text-primary'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </div>
  )
}

export default AppShell