import React, { createContext, useContext, useState } from 'react'

interface Booking {
  bookingId: string
  customerId: string
  barberProfileId: string
  startTime: Date
  endTime: Date
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show'
  serviceType: string
  totalPrice: number
  paymentStatus: 'pending' | 'paid' | 'refunded'
  isHouseCall: boolean
  barberName?: string
  customerName?: string
  serviceDescription?: string
}

interface BarberProfile {
  barberProfileId: string
  userId: string
  name: string
  specialties: string[]
  bio: string
  hourlyRate: number
  houseCallRadius: number
  houseCallFee: number
  rating: number
  reviewCount: number
  profilePictureUrl?: string
  location: string
  services: Array<{
    name: string
    duration: number
    price: number
  }>
}

interface BookingContextType {
  bookings: Booking[]
  barbers: BarberProfile[]
  addBooking: (booking: Omit<Booking, 'bookingId'>) => void
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void
  getBarberBookings: (barberId: string) => Booking[]
  getCustomerBookings: (customerId: string) => Booking[]
}

const BookingContext = createContext<BookingContextType | undefined>(undefined)

export const useBooking = () => {
  const context = useContext(BookingContext)
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([])
  
  // Mock barber data
  const [barbers] = useState<BarberProfile[]>([
    {
      barberProfileId: '1',
      userId: 'barber1',
      name: 'Mike Johnson',
      specialties: ['Fades', 'Beard Trims', 'Hot Towel Shaves'],
      bio: 'Professional barber with 8 years of experience. Specializing in modern cuts and classic styles.',
      hourlyRate: 45,
      houseCallRadius: 15,
      houseCallFee: 20,
      rating: 4.8,
      reviewCount: 127,
      location: 'Downtown',
      services: [
        { name: 'Basic Cut', duration: 30, price: 35 },
        { name: 'Cut + Beard Trim', duration: 45, price: 50 },
        { name: 'Premium Package', duration: 60, price: 65 },
      ]
    },
    {
      barberProfileId: '2',
      userId: 'barber2',
      name: 'Carlos Rodriguez',
      specialties: ['Straight Razor Shaves', 'Traditional Cuts', 'Mustache Styling'],
      bio: 'Traditional barber bringing old-school techniques to modern styles.',
      hourlyRate: 50,
      houseCallRadius: 10,
      houseCallFee: 25,
      rating: 4.9,
      reviewCount: 89,
      location: 'Midtown',
      services: [
        { name: 'Classic Cut', duration: 30, price: 40 },
        { name: 'Straight Razor Shave', duration: 45, price: 55 },
        { name: 'Full Service', duration: 75, price: 80 },
      ]
    },
    {
      barberProfileId: '3',
      userId: 'barber3',
      name: 'Alex Thompson',
      specialties: ['Modern Fades', 'Hair Styling', 'Color Treatments'],
      bio: 'Creative stylist specializing in contemporary looks and color work.',
      hourlyRate: 55,
      houseCallRadius: 20,
      houseCallFee: 30,
      rating: 4.7,
      reviewCount: 156,
      location: 'Uptown',
      services: [
        { name: 'Fade Cut', duration: 40, price: 45 },
        { name: 'Style + Color', duration: 90, price: 120 },
        { name: 'Consultation + Cut', duration: 60, price: 70 },
      ]
    }
  ])

  const addBooking = (bookingData: Omit<Booking, 'bookingId'>) => {
    const newBooking: Booking = {
      ...bookingData,
      bookingId: Math.random().toString(36),
    }
    setBookings(prev => [...prev, newBooking])
  }

  const updateBookingStatus = (bookingId: string, status: Booking['status']) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.bookingId === bookingId 
          ? { ...booking, status }
          : booking
      )
    )
  }

  const getBarberBookings = (barberId: string) => {
    return bookings.filter(booking => booking.barberProfileId === barberId)
  }

  const getCustomerBookings = (customerId: string) => {
    return bookings.filter(booking => booking.customerId === customerId)
  }

  return (
    <BookingContext.Provider value={{
      bookings,
      barbers,
      addBooking,
      updateBookingStatus,
      getBarberBookings,
      getCustomerBookings
    }}>
      {children}
    </BookingContext.Provider>
  )
}