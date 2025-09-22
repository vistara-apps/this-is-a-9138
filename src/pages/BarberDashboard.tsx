import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useBooking } from '../context/BookingContext'
import { 
  CalendarIcon, 
  ClockIcon, 
  CurrencyDollarIcon,
  UserGroupIcon,
  StarIcon,
  TrendingUpIcon
} from '@heroicons/react/24/outline'
import { format } from 'date-fns'

const BarberDashboard: React.FC = () => {
  const { user } = useAuth()
  const { getBarberBookings, barbers } = useBooking()
  
  // Find current barber profile
  const barberProfile = barbers.find(b => b.userId === user?.userId)
  const bookings = getBarberBookings(barberProfile?.barberProfileId || '')
  
  // Calculate stats
  const todayBookings = bookings.filter(b => 
    format(b.startTime, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
  )
  const thisWeekRevenue = bookings
    .filter(b => b.status === 'completed' && 
      b.startTime >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
    .reduce((sum, b) => sum + b.totalPrice, 0)
  
  const upcomingBookings = bookings
    .filter(b => b.status === 'confirmed' && b.startTime > new Date())
    .sort((a, b) => a.startTime.getTime() - b.startTime.getTime())
    .slice(0, 5)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:ml-64">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-text-secondary">
          Here's your business overview for today
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Today's Bookings</p>
              <p className="text-2xl font-bold text-text-primary">{todayBookings.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">This Week's Revenue</p>
              <p className="text-2xl font-bold text-text-primary">${thisWeekRevenue}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CurrencyDollarIcon className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Total Clients</p>
              <p className="text-2xl font-bold text-text-primary">{bookings.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <UserGroupIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Rating</p>
              <p className="text-2xl font-bold text-text-primary">{barberProfile?.rating || 4.8}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <StarIcon className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <button className="card hover:shadow-lg transition-shadow text-left">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <ClockIcon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Update Availability</h3>
              <p className="text-sm text-text-secondary">Manage your schedule</p>
            </div>
          </div>
        </button>

        <button className="card hover:shadow-lg transition-shadow text-left">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUpIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Create Promotion</h3>
              <p className="text-sm text-text-secondary">Boost your bookings</p>
            </div>
          </div>
        </button>

        <button className="card hover:shadow-lg transition-shadow text-left">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CurrencyDollarIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">View Earnings</h3>
              <p className="text-sm text-text-secondary">Track your income</p>
            </div>
          </div>
        </button>
      </div>

      {/* Upcoming Bookings */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Upcoming Bookings</h2>
          <button className="text-primary hover:text-primary/80 text-sm font-medium">
            View All
          </button>
        </div>

        {upcomingBookings.length > 0 ? (
          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div key={booking.bookingId} className="flex items-center justify-between p-4 bg-bg rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <UserGroupIcon className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">{booking.customerName || 'Customer'}</h3>
                    <p className="text-sm text-text-secondary">{booking.serviceType}</p>
                    <p className="text-xs text-text-secondary">
                      {format(booking.startTime, 'MMM d • h:mm a')}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-text-primary">${booking.totalPrice}</p>
                  {booking.isHouseCall && (
                    <span className="inline-flex px-2 py-1 text-xs bg-accent/10 text-accent rounded-full">
                      House Call
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CalendarIcon className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No upcoming bookings</h3>
            <p className="text-text-secondary">Your schedule is clear for now.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default BarberDashboard