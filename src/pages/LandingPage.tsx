import React from 'react'
import { Link } from 'react-router-dom'
import { 
  ScissorsIcon, 
  MapPinIcon, 
  ClockIcon, 
  StarIcon,
  PhoneIcon,
  CreditCardIcon 
} from '@heroicons/react/24/outline'

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <ScissorsIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-text-primary">Cut & Connect</h1>
          </div>
          <Link to="/auth" className="btn-primary">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Your On-Demand Barbershop,
            <span className="text-accent block">In Your Pocket</span>
          </h2>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Discover, book, and pay for premium barber services instantly. 
            Whether at the shop or at your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth" className="btn-primary text-lg px-8 py-4">
              Book Your Cut
            </Link>
            <Link to="/auth?role=barber" className="btn-secondary text-lg px-8 py-4">
              Join as Barber
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-text-primary mb-12">
            Why Choose Cut & Connect?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPinIcon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-text-primary mb-2">Find Nearby Barbers</h4>
              <p className="text-text-secondary">
                Locate skilled barbers in your area with real-time availability and ratings.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <ClockIcon className="w-8 h-8 text-accent" />
              </div>
              <h4 className="text-xl font-semibold text-text-primary mb-2">Instant Booking</h4>
              <p className="text-text-secondary">
                Book appointments instantly with confirmation and calendar sync.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <PhoneIcon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-text-primary mb-2">House Calls</h4>
              <p className="text-text-secondary">
                Get premium barbering services in the comfort of your own home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Barbers */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-text-primary mb-6">
                Grow Your Barbering Business
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                    <CreditCardIcon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Secure Payments</h4>
                    <p className="text-text-secondary">Get paid instantly with secure payment processing.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mt-1">
                    <StarIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Build Your Reputation</h4>
                    <p className="text-text-secondary">Collect reviews and build a loyal customer base.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                    <ClockIcon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Flexible Schedule</h4>
                    <p className="text-text-secondary">Manage your availability and bookings with ease.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-surface rounded-xl p-8 shadow-lg">
              <h4 className="text-xl font-semibold text-text-primary mb-4">Ready to join?</h4>
              <p className="text-text-secondary mb-6">
                Start accepting bookings today and grow your barbering business.
              </p>
              <Link to="/auth?role=barber" className="btn-accent w-full block text-center">
                Start as Barber
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-primary text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <ScissorsIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Cut & Connect</span>
          </div>
          <p className="text-gray-300">
            © 2024 Cut & Connect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage