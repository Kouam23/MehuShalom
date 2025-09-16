'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export default function ProgramsPage() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  const programs = [
    {
      id: 'cirp',
      name: 'CIRP (Conference Internationale de Réveil et Prophétie)',
      period: 'Annual Conference',
      description: 'International Conference on Revival and Prophecy',
      fullDescription: 'CIRP is our flagship annual conference that brings together believers from around the world for a powerful time of revival, prophetic ministry, and spiritual impartation. This conference features renowned speakers, prophetic declarations, and life-changing encounters with the Holy Spirit.',
      image: 'https://images.unsplash.com/photo-1541558869434-2840d308329a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['International Speakers', 'Prophetic Ministry', 'Healing Services', 'Youth Programs', 'Children Ministry']
    },
    {
      id: 'youth-day',
      name: 'Youth Day Celebration',
      period: 'Annual Event',
      description: 'Empowering the next generation of believers',
      fullDescription: 'Youth Day is a special annual celebration dedicated to empowering and encouraging young believers. This event features dynamic worship, relevant teaching, and activities designed to strengthen their faith and equip them for ministry.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Youth Worship', 'Leadership Training', 'Career Guidance', 'Talent Shows', 'Sports Activities']
    },
    {
      id: 'women-conference',
      name: 'Women Conference',
      period: 'Annual Conference',
      description: 'Empowering women in faith and life',
      fullDescription: 'Our annual Women Conference brings together women of all ages for a time of spiritual renewal, fellowship, and empowerment. This conference addresses issues specific to women and provides practical tools for spiritual growth and life success.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Women Speakers', 'Prayer Sessions', 'Skill Workshops', 'Fellowship', 'Mentorship Programs']
    },
    {
      id: 'men-retreat',
      name: 'Men Retreat',
      period: 'Annual Retreat',
      description: 'Building strong men of character and faith',
      fullDescription: 'The Men Retreat is a powerful annual gathering designed to strengthen men in their faith, character, and leadership. This retreat provides a safe space for men to grow spiritually, build relationships, and develop leadership skills for their families and communities.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Leadership Training', 'Accountability Groups', 'Prayer Sessions', 'Fellowship', 'Outdoor Activities']
    },
    {
      id: 'children-camp',
      name: 'Children Camp',
      period: 'Annual Camp',
      description: 'Nurturing young children in the faith',
      fullDescription: 'Children Camp is a fun-filled annual program designed to teach children about God in an engaging and age-appropriate way. Through games, stories, crafts, and activities, children learn biblical principles while having fun and making friends.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Bible Stories', 'Games & Activities', 'Crafts', 'Music & Dance', 'Character Building']
    },
    {
      id: 'prayer-summit',
      name: 'Prayer Summit',
      period: 'Annual Event',
      description: 'Intensive prayer and intercession',
      fullDescription: 'The Prayer Summit is a powerful annual gathering focused on intensive prayer, intercession, and spiritual warfare. This event brings together prayer warriors and intercessors for a time of deep spiritual engagement and breakthrough.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['24-Hour Prayer', 'Intercession', 'Fasting', 'Spiritual Warfare', 'Breakthrough Sessions']
    },
    {
      id: 'evangelism-crusade',
      name: 'Evangelism Crusade',
      period: 'Annual Crusade',
      description: 'Spreading the Gospel and winning souls',
      fullDescription: 'Our annual Evangelism Crusade is a powerful outreach event designed to spread the Gospel and win souls for Christ. This crusade features dynamic preaching, healing services, and altar calls that lead to salvation and transformation.',
      image: 'https://images.unsplash.com/photo-1541558869434-2840d308329a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Street Preaching', 'Healing Services', 'Altar Calls', 'Follow-up Programs', 'Community Outreach']
    },
    {
      id: 'thanksgiving-service',
      name: 'Thanksgiving Service',
      period: 'Annual Service',
      description: 'Giving thanks for God\'s faithfulness',
      fullDescription: 'The Thanksgiving Service is a special annual celebration where we give thanks to God for His faithfulness throughout the year. This service features testimonies, special offerings, and a time of gratitude for all God has done in our lives and church.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Testimonies', 'Special Offerings', 'Gratitude Sessions', 'Praise & Worship', 'Fellowship']
    },
    {
      id: 'leadership-summit',
      name: 'Leadership Summit',
      period: 'Annual Summit',
      description: 'Developing leaders for ministry and life',
      fullDescription: 'The Leadership Summit is an annual training event designed to develop and equip leaders for effective ministry and life. This summit provides practical tools, biblical principles, and hands-on training for current and emerging leaders.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Leadership Training', 'Ministry Skills', 'Character Development', 'Vision Casting', 'Practical Workshops']
    }
  ];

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
            <Link href="/vision" className="text-white hover:text-yellow-300 transition-colors">OUR VISION</Link>
            <Link href="/services" className="text-white hover:text-yellow-300 transition-colors">SERVICE TIMES</Link>
            <Link href="/departments" className="text-white hover:text-yellow-300 transition-colors">DEPARTMENTS</Link>
            <Link href="/programs" className="text-yellow-300 font-semibold">PROGRAMS</Link>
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
              Annual <span className="text-yellow-400 font-serif italic">Programs</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover our yearly events and programs designed to strengthen faith, build community, and spread the Gospel
            </p>
          </div>

          {/* Programs Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {programs.map((program) => (
              <div
                key={program.id}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 cursor-pointer hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                onClick={() => setSelectedProgram(program)}
              >
                <div className="text-center">
                  <div className="h-48 bg-cover bg-center rounded-lg mb-4" style={{backgroundImage: `url(${program.image})`}}>
                    <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{program.name}</h3>
                  <p className="text-yellow-400 font-semibold text-sm mb-3">{program.period}</p>
                  <p className="text-blue-100 text-sm leading-relaxed">{program.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Program Modal */}
          {selectedProgram && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="relative">
                  {/* Program Image */}
                  <div className="h-64 bg-cover bg-center rounded-t-2xl" style={{backgroundImage: `url(${selectedProgram.image})`}}>
                    <div className="absolute inset-0 bg-black/40 rounded-t-2xl"></div>
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={() => setSelectedProgram(null)}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  {/* Program Content */}
                  <div className="p-8">
                    <div className="mb-6">
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedProgram.name}</h2>
                      <p className="text-yellow-600 font-semibold text-lg">{selectedProgram.period}</p>
                    </div>
                    
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      {selectedProgram.fullDescription}
                    </p>
                    
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">Program Features</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {selectedProgram.features.map((feature, index) => (
                          <div key={index} className="flex items-center">
                            <svg className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <button
                        onClick={() => setSelectedProgram(null)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                      >
                        Close
                      </button>
                      <Link
                        href="/give"
                        className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-6 py-3 rounded-lg font-semibold transition-colors"
                        onClick={() => setSelectedProgram(null)}
                      >
                        Support This Program
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Call to Action */}
          <section className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Join Our Programs</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-3xl mx-auto">
              Our annual programs are designed to strengthen your faith, build meaningful relationships, 
              and equip you for effective ministry. Don't miss out on these life-changing opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services" className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300">
                ATTEND A SERVICE
              </Link>
              <Link href="/give" className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/30 transition-colors duration-300 border border-white/30">
                SUPPORT PROGRAMS
              </Link>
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
