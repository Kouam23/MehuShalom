import React from 'react';
import Link from 'next/link';

const Hero = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-sm px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-blue-900 font-bold text-xl">MS</span>
            </div>
            <span className="ml-3 text-white font-bold text-xl">MEHU SHALOM</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-yellow-300 transition-colors">HOME</Link>
            <Link href="/visionary" className="text-white hover:text-yellow-300 transition-colors">THE VISIONARY</Link>
            <Link href="/vision" className="text-white hover:text-yellow-300 transition-colors">OUR VISION</Link>
            <Link href="/services" className="text-white hover:text-yellow-300 transition-colors">SERVICE TIMES</Link>
            <Link href="/departments" className="text-white hover:text-yellow-300 transition-colors">DEPARTMENTS</Link>
            <Link href="/programs" className="text-white hover:text-yellow-300 transition-colors">PROGRAMS</Link>
            <Link href="/institute" className="text-white hover:text-yellow-300 transition-colors">INSTITUTE</Link>
            <Link href="/give" className="text-white hover:text-yellow-300 transition-colors">GIVE</Link>
          </nav>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541558869434-2840d308329a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-30"></div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-blue-900/60"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="space-y-8">
            {/* Church Name and Tagline */}
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-8xl font-bold text-white leading-tight">
                <span className="block">MEHU</span>
                <span className="block text-yellow-400 font-serif italic">SHALOM</span>
              </h1>
              <p className="text-2xl lg:text-3xl text-yellow-300 font-semibold">
                House of Peace
              </p>
              <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                A Missionary Post of the CBC - Cameroon Baptist Convention
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-blue-100 leading-relaxed max-w-4xl mx-auto">
              Welcome to MEHU SHALOM, where we are committed to raising a people of worshippers who will worship the Father in spirit and in truth. Join us as we seek to bring revival through the Christian mindset via the Word and impartation.
            </p>

            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link href="/vision" className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300">
                LEARN MORE
              </Link>
              <Link href="/services" className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/30 transition-colors duration-300 border border-white/30">
                SERVICE TIMES
              </Link>
              <Link href="/give" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300">
                GIVE ONLINE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section - Quick Info Cards */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Times Card */}
            <div className="text-center space-y-4 p-6 bg-blue-50 rounded-xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-900">Service Times</h3>
              <p className="text-blue-700">
                Tuesdays: 6:30 PM - 8:30 PM<br/>
                Thursdays: 6:30 PM - 9:30 PM
              </p>
            </div>

            {/* Location Card */}
            <div className="text-center space-y-4 p-6 bg-yellow-50 rounded-xl">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-yellow-900">Location</h3>
              <p className="text-yellow-700">
                Lycée Bilingue of Essos<br/>
                Yaoundé, Cameroon
              </p>
            </div>

            {/* Vision Card */}
            <div className="text-center space-y-4 p-6 bg-green-50 rounded-xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-900">Our Vision</h3>
              <p className="text-green-700">
                To raise a people of worshippers who will worship the Father in spirit and in truth
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
