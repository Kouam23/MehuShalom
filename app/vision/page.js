import React from 'react';
import Link from 'next/link';

export default function VisionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-sm px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-blue-900 font-bold text-xl">MS</span>
            </div>
            <span className="ml-3 text-white font-bold text-xl">MEHU SHALOM</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-yellow-300 transition-colors">HOME</Link>
            <Link href="/visionary" className="text-white hover:text-yellow-300 transition-colors">THE VISIONARY</Link>
            <Link href="/vision" className="text-yellow-300 font-semibold">OUR VISION</Link>
            <Link href="/services" className="text-white hover:text-yellow-300 transition-colors">SERVICE TIMES</Link>
            <Link href="/departments" className="text-white hover:text-yellow-300 transition-colors">DEPARTMENTS</Link>
            <Link href="/programs" className="text-white hover:text-yellow-300 transition-colors">PROGRAMS</Link>
            <Link href="/institute" className="text-white hover:text-yellow-300 transition-colors">INSTITUTE</Link>
            <Link href="/give" className="text-white hover:text-yellow-300 transition-colors">GIVE</Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Our <span className="text-yellow-400 font-serif italic">Vision</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Understanding our divine calling and purpose
            </p>
          </div>

          {/* Vision Statement */}
          <section className="mb-20">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-8">Vision Statement</h2>
              
              {/* French Version */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-yellow-400 mb-4">Version Française</h3>
                <p className="text-2xl lg:text-3xl text-white font-medium leading-relaxed italic">
                  "Susciter un peuple d'adorateur qui adoreront le père en esprit et en verité."
                </p>
              </div>

              {/* English Translation */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-yellow-400 mb-4">English Translation</h3>
                <p className="text-2xl lg:text-3xl text-white font-medium leading-relaxed">
                  "To raise a people of worshippers who will worship the Father in spirit and in truth."
                </p>
              </div>

              {/* Vision Explanation */}
              <div className="max-w-4xl mx-auto">
                <p className="text-lg text-blue-100 leading-relaxed">
                  Our vision is to bring revival through the Christian mindset via the Word and impartation. 
                  We are committed to nurturing a community that truly understands and practices authentic worship, 
                  grounded in both spiritual depth and biblical truth.
                </p>
              </div>
            </div>
          </section>

          {/* Visual Symbolism Section */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Visual Symbolism</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Flaming Lion */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Flaming Lion</h3>
                <p className="text-lg text-blue-100 font-semibold">Spiritual Authority</p>
                <p className="text-blue-200 mt-4">
                  Representing the boldness and courage needed to lead God's people with divine authority and strength.
                </p>
              </div>

              {/* Flaming Eagle */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Flaming Eagle</h3>
                <p className="text-lg text-blue-100 font-semibold">Spiritual Vision</p>
                <p className="text-blue-200 mt-4">
                  Symbolizing the ability to see beyond the natural realm and perceive God's plans and purposes with clarity.
                </p>
              </div>

              {/* Flaming Dove */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Flaming Dove</h3>
                <p className="text-lg text-blue-100 font-semibold">Holiness</p>
                <p className="text-blue-200 mt-4">
                  Representing the purity and sanctification required to serve God and minister to His people effectively.
                </p>
              </div>
            </div>
          </section>

          {/* Mission Statement */}
          <section className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Mission</h2>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg text-blue-100 leading-relaxed mb-6">
                At MEHU SHALOM, we are dedicated to creating an environment where every believer can grow in their 
                relationship with God through authentic worship, sound biblical teaching, and the power of the Holy Spirit.
              </p>
              <p className="text-lg text-blue-100 leading-relaxed mb-6">
                We believe that true worship transcends mere ritual and becomes a lifestyle of devotion, service, 
                and transformation. Through our various ministries and programs, we seek to equip believers to 
                become effective witnesses of Christ in their communities and beyond.
              </p>
              <p className="text-lg text-blue-100 leading-relaxed">
                Our commitment is to raise a generation of worshippers who will impact the world for the Kingdom of God, 
                walking in spiritual authority, divine vision, and holy living.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-white hover:text-yellow-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-yellow-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-yellow-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
              </svg>
            </a>
            <a href="mailto:contact@mehushalom.org" className="text-white hover:text-yellow-300 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
          <p className="text-blue-100">&copy; 2024 MEHU SHALOM - House of Peace. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
