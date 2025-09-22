import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { 
  StarIcon, 
  MapPinIcon, 
  ClockIcon,
  PhoneIcon,
  CurrencyDollarIcon,
  HomeIcon
} from '@heroicons/react/24/outline'

const BarberProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { barbers } = useBooking()
  
  const barber = barbers.find(b => b.barberProfileId === id)

  if (!barber) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 sm:ml-64">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Barber Not Found</h1>
          <Link to="/book" className="btn-primary">
            Back to Search
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:ml-64">
      {/* Header */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto md:mx-0">
            <span className="text-2xl font-bold text-gray-600">
              {barber.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-text-primary mb-2">{barber.name}</h1>
            <div className="flex items-center justify-center md:justify-start space-x-1 mb-2">
              <StarIcon className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="font-medium text-text-primary">{barber.rating}</span>
              <span className="text-text-secondary">({barber.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center justify-center md:justify-start space-x-1 mb-4">
              <MapPinIcon className="w-4 h-4 text-text-secondary" />
              <span className="text-text-secondary">{barber.location}</span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {barber.specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-center">
            <Link to="/book" className="btn-primary">
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">About</h2>
        <p className="text-text-secondary">{barber.bio}</p>
      </div>

      {/* Services */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Services</h2>
        <div className="space-y-4">
          {barber.services.map((service, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-bg rounded-lg">
              <div>
                <h3 className="font-medium text-text-primary">{service.name}</h3>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="w-4 h-4 text-text-secondary" />
                    <span className="text-sm text-text-secondary">{service.duration} min</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-text-primary">${service.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* House Call Info */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">House Call Service</h2>
        <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <HomeIcon className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-medium text-text-primary">Available in {barber.houseCallRadius} mile radius</h3>
              <p className="text-sm text-text-secondary">Premium in-home service</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-text-primary">+${barber.houseCallFee}</p>
            <p className="text-sm text-text-secondary">Additional fee</p>
          </div>
        </div>
      </div>

      {/* Contact & Book */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold text-text-primary mb-4">Contact Info</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <MapPinIcon className="w-5 h-5 text-text-secondary" />
              <span className="text-text-secondary">{barber.location}</span>
            </div>
            <div className="flex items-center space-x-3">
              <CurrencyDollarIcon className="w-5 h-5 text-text-secondary" />
              <span className="text-text-secondary">From ${Math.min(...barber.services.map(s => s.price))}/service</span>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="font-semibold text-text-primary mb-4">Ready to book?</h3>
          <p className="text-text-secondary mb-4">
            Select a service and time that works for you.
          </p>
          <Link to="/book" className="btn-primary w-full text-center block">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BarberProfile