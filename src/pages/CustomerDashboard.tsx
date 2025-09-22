import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBooking } from '../context/BookingContext'
import { 
  PlusIcon, 
  ClockIcon, 
  StarIcon,
  MapPinIcon,
  CalendarIcon 
} from '@heroicons/react/24/outline'
import { format } from 'date-fns'

const CustomerDashboard: React.FC = () => {
  const { user } = useAuth()
  const { barbers, getCustomerBookings } = useBooking()
  const recentBookings = getCustomerBookings(user?.userId || '').slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:ml-64">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-text-secondary">
          Ready for your next great haircut?
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Link to="/book" className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <PlusIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Book Now</h3>
              <p className="text-sm text-text-secondary">Find your next barber</p>
            </div>
          </div>
        </Link>

        <div className="card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Appointments</h3>
              <p className="text-sm text-text-secondary">{recentBookings.length} upcoming</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <StarIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Loyalty Points</h3>
              <p className="text-sm text-text-secondary">150 points earned</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">Recent Appointments</h2>
          <Link to="/appointments" className="text-primary hover:text-primary/80 text-sm font-medium">
            View All
          </Link>
        </div>

        {recentBookings.length > 0 ? (
          <div className="space-y-4">
            {recentBookings.map((booking) => {
              const barber = barbers.find(b => b.barberProfileId === booking.barberProfileId)
              return (
                <div key={booking.bookingId} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {barber?.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-medium text-text-primary">{barber?.name}</h3>
                        <p className="text-sm text-text-secondary">{booking.serviceType}</p>
                        <p className="text-xs text-text-secondary">
                          {format(booking.startTime, 'MMM d, yyyy • h:mm a')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {booking.status}
                      </span>
                      <p className="text-sm font-medium text-text-primary mt-1">
                        ${booking.totalPrice}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="card text-center py-8">
            <ClockIcon className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No appointments yet</h3>
            <p className="text-text-secondary mb-4">Book your first appointment to get started!</p>
            <Link to="/book" className="btn-primary">
              Book Now
            </Link>
          </div>
        )}
      </div>

      {/* Featured Barbers */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Featured Barbers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {barbers.slice(0, 3).map((barber) => (
            <Link 
              key={barber.barberProfileId} 
              to={`/barber/${barber.barberProfileId}`}
              className="card hover:shadow-lg transition-shadow"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-lg font-medium text-gray-600">
                    {barber.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-semibold text-text-primary mb-1">{barber.name}</h3>
                <div className="flex items-center justify-center space-x-1 mb-2">
                  <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-text-secondary">{barber.rating} ({barber.reviewCount})</span>
                </div>
                <div className="flex items-center justify-center space-x-1 text-text-secondary text-sm mb-2">
                  <MapPinIcon className="w-4 h-4" />
                  <span>{barber.location}</span>
                </div>
                <p className="text-sm text-text-secondary">
                  From ${barber.services[0]?.price || barber.hourlyRate}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CustomerDashboard