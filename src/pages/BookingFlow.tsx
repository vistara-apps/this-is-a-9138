import React, { useState } from 'react'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { 
  MapPinIcon, 
  StarIcon, 
  ClockIcon,
  CurrencyDollarIcon,
  HomeIcon,
  BuildingStorefrontIcon,
  ArrowLeftIcon,
  CheckIcon
} from '@heroicons/react/24/outline'
import { format, addDays, addHours, startOfHour } from 'date-fns'

const BookingFlow: React.FC = () => {
  const { barbers, addBooking } = useBooking()
  const { user } = useAuth()
  const navigate = useNavigate()
  
  const [step, setStep] = useState(1) // 1: Select Barber, 2: Select Service, 3: Select Time, 4: Choose Location, 5: Confirm
  const [selectedBarber, setSelectedBarber] = useState<string>('')
  const [selectedService, setSelectedService] = useState<any>(null)
  const [selectedDateTime, setSelectedDateTime] = useState<Date | null>(null)
  const [isHouseCall, setIsHouseCall] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredBarbers = barbers.filter(barber =>
    barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    barber.specialties.some(specialty => 
      specialty.toLowerCase().includes(searchQuery.toLowerCase())
    )
  )

  const generateTimeSlots = () => {
    const slots = []
    const today = new Date()
    
    for (let day = 0; day < 7; day++) {
      const date = addDays(today, day)
      for (let hour = 9; hour < 18; hour++) {
        const slot = startOfHour(addHours(date, hour))
        slots.push(slot)
      }
    }
    return slots
  }

  const timeSlots = generateTimeSlots()

  const handleBookingConfirm = () => {
    if (!selectedBarber || !selectedService || !selectedDateTime || !user) return

    const barber = barbers.find(b => b.barberProfileId === selectedBarber)
    const totalPrice = selectedService.price + (isHouseCall ? (barber?.houseCallFee || 0) : 0)

    addBooking({
      customerId: user.userId,
      barberProfileId: selectedBarber,
      startTime: selectedDateTime,
      endTime: addHours(selectedDateTime, selectedService.duration / 60),
      status: 'confirmed',
      serviceType: selectedService.name,
      totalPrice,
      paymentStatus: 'paid',
      isHouseCall,
      barberName: barber?.name,
      customerName: `${user.firstName} ${user.lastName}`,
      serviceDescription: selectedService.name
    })

    navigate('/dashboard')
  }

  const currentBarber = barbers.find(b => b.barberProfileId === selectedBarber)

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:ml-64">
      {/* Header */}
      <div className="flex items-center mb-6">
        {step > 1 && (
          <button
            onClick={() => setStep(step - 1)}
            className="mr-4 p-2 hover:bg-bg rounded-lg"
          >
            <ArrowLeftIcon className="w-5 h-5 text-text-secondary" />
          </button>
        )}
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Book Appointment</h1>
          <p className="text-text-secondary">Step {step} of 5</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((stepNumber) => (
            <React.Fragment key={stepNumber}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                stepNumber <= step ? 'bg-primary text-white' : 'bg-border text-text-secondary'
              }`}>
                {stepNumber < step ? <CheckIcon className="w-4 h-4" /> : stepNumber}
              </div>
              {stepNumber < 5 && (
                <div className={`flex-1 h-1 mx-2 ${
                  stepNumber < step ? 'bg-primary' : 'bg-border'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="space-y-6">
        {/* Step 1: Select Barber */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Choose Your Barber</h2>
            
            {/* Search */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Search by name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input"
              />
            </div>

            {/* Barber List */}
            <div className="grid gap-4">
              {filteredBarbers.map((barber) => (
                <div
                  key={barber.barberProfileId}
                  onClick={() => setSelectedBarber(barber.barberProfileId)}
                  className={`card cursor-pointer transition-all ${
                    selectedBarber === barber.barberProfileId
                      ? 'ring-2 ring-primary border-primary'
                      : 'hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-lg font-medium text-gray-600">
                        {barber.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-primary">{barber.name}</h3>
                      <div className="flex items-center space-x-1 mb-1">
                        <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-text-secondary">
                          {barber.rating} ({barber.reviewCount} reviews)
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 mb-2">
                        <MapPinIcon className="w-4 h-4 text-text-secondary" />
                        <span className="text-sm text-text-secondary">{barber.location}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {barber.specialties.slice(0, 3).map((specialty) => (
                          <span
                            key={specialty}
                            className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-text-primary">
                        From ${Math.min(...barber.services.map(s => s.price))}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!selectedBarber}
              className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Select Service */}
        {step === 2 && currentBarber && (
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Choose Your Service</h2>
            
            <div className="grid gap-4">
              {currentBarber.services.map((service, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedService(service)}
                  className={`card cursor-pointer transition-all ${
                    selectedService?.name === service.name
                      ? 'ring-2 ring-primary border-primary'
                      : 'hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-text-primary">{service.name}</h3>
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
                </div>
              ))}
            </div>

            <button
              onClick={() => setStep(3)}
              disabled={!selectedService}
              className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 3: Select Date & Time */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Choose Date & Time</h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {timeSlots.slice(0, 20).map((slot) => (
                <button
                  key={slot.toISOString()}
                  onClick={() => setSelectedDateTime(slot)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                    selectedDateTime?.toISOString() === slot.toISOString()
                      ? 'bg-primary text-white border-primary'
                      : 'bg-surface border-border text-text-primary hover:bg-bg'
                  }`}
                >
                  <div>{format(slot, 'MMM d')}</div>
                  <div>{format(slot, 'h:mm a')}</div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(4)}
              disabled={!selectedDateTime}
              className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 4: Choose Location */}
        {step === 4 && currentBarber && (
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Choose Location</h2>
            
            <div className="grid gap-4">
              <div
                onClick={() => setIsHouseCall(false)}
                className={`card cursor-pointer transition-all ${
                  !isHouseCall
                    ? 'ring-2 ring-primary border-primary'
                    : 'hover:shadow-lg'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <BuildingStorefrontIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">Visit Barber Shop</h3>
                    <p className="text-sm text-text-secondary">{currentBarber.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-text-primary">
                      ${selectedService?.price || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div
                onClick={() => setIsHouseCall(true)}
                className={`card cursor-pointer transition-all ${
                  isHouseCall
                    ? 'ring-2 ring-primary border-primary'
                    : 'hover:shadow-lg'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <HomeIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">House Call</h3>
                    <p className="text-sm text-text-secondary">
                      Service at your location (+${currentBarber.houseCallFee} fee)
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-text-primary">
                      ${(selectedService?.price || 0) + currentBarber.houseCallFee}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(5)}
              className="btn-primary w-full mt-6"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 5: Confirm Booking */}
        {step === 5 && currentBarber && selectedService && selectedDateTime && (
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Confirm Booking</h2>
            
            <div className="card mb-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Barber:</span>
                  <span className="font-medium text-text-primary">{currentBarber.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Service:</span>
                  <span className="font-medium text-text-primary">{selectedService.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Date & Time:</span>
                  <span className="font-medium text-text-primary">
                    {format(selectedDateTime, 'MMM d, yyyy • h:mm a')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Location:</span>
                  <span className="font-medium text-text-primary">
                    {isHouseCall ? 'House Call' : 'Barber Shop'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Duration:</span>
                  <span className="font-medium text-text-primary">{selectedService.duration} minutes</span>
                </div>
                <hr className="border-border" />
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span className="text-text-primary">Total:</span>
                  <span className="text-text-primary">
                    ${selectedService.price + (isHouseCall ? currentBarber.houseCallFee : 0)}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleBookingConfirm}
              className="btn-primary w-full"
            >
              Confirm & Pay
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default BookingFlow