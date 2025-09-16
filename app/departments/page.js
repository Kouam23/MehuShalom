'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export default function DepartmentsPage() {
  const [selectedDept, setSelectedDept] = useState(null);

  const departments = [
    {
      id: 'social',
      name: 'Social Department',
      icon: '👥',
      description: 'Community outreach and social welfare programs',
      fullDescription: 'The Social Department is responsible for organizing community outreach programs, social welfare initiatives, and ensuring the church serves as a beacon of hope in the community. We coordinate food drives, visitations, and support programs for the less privileged.',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'youth',
      name: 'Youth Department',
      icon: '🎯',
      description: 'Empowering the next generation of believers',
      fullDescription: 'Our Youth Department focuses on nurturing young believers through dynamic programs, mentorship, and activities that build character and faith. We organize youth conferences, leadership training, and social activities that strengthen their relationship with God.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'women',
      name: 'Women Department',
      icon: '👩',
      description: 'Supporting and empowering women in faith',
      fullDescription: 'The Women Department creates a supportive environment for women to grow spiritually, emotionally, and socially. We organize women conferences, prayer meetings, skill development programs, and provide mentorship for young women.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'men',
      name: 'Men Department',
      icon: '👨',
      description: 'Building strong men of character and faith',
      fullDescription: 'Our Men Department focuses on developing godly character, leadership skills, and spiritual maturity among men. We organize men retreats, accountability groups, and programs that strengthen family and community leadership.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'protocol',
      name: 'Protocol Department',
      icon: '🎖️',
      description: 'Ensuring order and excellence in church events',
      fullDescription: 'The Protocol Department maintains order, dignity, and excellence in all church events and ceremonies. We coordinate seating arrangements, manage VIP guests, and ensure smooth execution of special services and programs.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'usher',
      name: 'Usher Department',
      icon: '🤝',
      description: 'Welcoming and assisting church members and visitors',
      fullDescription: 'Our Usher Department serves as the first point of contact for members and visitors. We provide assistance, maintain order during services, distribute materials, and ensure everyone feels welcome and comfortable in our church.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'choir',
      name: 'Choir Department',
      icon: '🎵',
      description: 'Leading worship through music and song',
      fullDescription: 'The Choir Department leads the congregation in worship through music, song, and praise. We prepare special musical presentations, lead congregational singing, and use music as a powerful tool for spiritual edification and worship.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'intercession',
      name: 'Intercession Department',
      icon: '🙏',
      description: 'Prayer warriors and spiritual intercessors',
      fullDescription: 'Our Intercession Department consists of dedicated prayer warriors who intercede for the church, community, and world. We organize prayer meetings, fasting programs, and maintain a continuous prayer covering for all church activities.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'evangelism',
      name: 'Evangelism Department',
      icon: '📢',
      description: 'Spreading the Gospel and winning souls',
      fullDescription: 'The Evangelism Department is committed to spreading the Gospel and winning souls for Christ. We organize evangelistic outreaches, street preaching, follow-up programs, and equip members to share their faith effectively.',
      image: 'https://images.unsplash.com/photo-1541558869434-2840d308329a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'media',
      name: 'Media Department',
      icon: '📺',
      description: 'Managing church communications and technology',
      fullDescription: 'Our Media Department handles all church communications, social media presence, audio-visual equipment, and digital content creation. We ensure the church message reaches a wider audience through various media platforms.',
      image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'children',
      name: 'Children Department',
      icon: '👶',
      description: 'Nurturing young children in the faith',
      fullDescription: 'The Children Department provides age-appropriate spiritual education and activities for children. We organize Sunday school, children programs, and create a fun, safe environment where children can learn about God and develop their faith.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'elders',
      name: 'Elders Department',
      icon: '👴',
      description: 'Spiritual guidance and church governance',
      fullDescription: 'Our Elders Department provides spiritual guidance, wisdom, and oversight for the church. The elders serve as spiritual fathers, offering counsel, prayer, and maintaining the spiritual integrity and direction of the church.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'maintenance',
      name: 'Maintenance Department',
      icon: '🔧',
      description: 'Keeping church facilities in excellent condition',
      fullDescription: 'The Maintenance Department ensures all church facilities are clean, safe, and well-maintained. We handle repairs, cleaning, security, and create a conducive environment for worship and church activities.',
      image: 'https://images.unsplash.com/photo-1581578731548-c6a0c3f2f4c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'builder',
      name: 'Builder Department',
      icon: '🏗️',
      description: 'Construction and development projects',
      fullDescription: 'Our Builder Department handles construction projects, renovations, and development initiatives for the church. We coordinate building projects, manage contractors, and ensure quality construction that serves the church community.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'translation',
      name: 'Translation Department',
      icon: '🌐',
      description: 'Bridging language barriers in ministry',
      fullDescription: 'The Translation Department ensures effective communication across different languages. We provide translation services during services, translate materials, and help bridge cultural and linguistic gaps in our diverse congregation.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'health',
      name: 'Health Department',
      icon: '🏥',
      description: 'Promoting health and wellness in the community',
      fullDescription: 'Our Health Department promotes physical and mental wellness within the church community. We organize health awareness programs, medical outreaches, and provide support for health-related needs of church members.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'hygiene',
      name: 'Hygiene Department',
      icon: '🧼',
      description: 'Maintaining cleanliness and hygiene standards',
      fullDescription: 'The Hygiene Department ensures high standards of cleanliness and hygiene in all church facilities. We maintain sanitation, provide hygiene education, and create a healthy environment for worship and fellowship.',
      image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'juridic',
      name: 'Juridic Affairs Department',
      icon: '⚖️',
      description: 'Legal matters and church governance',
      fullDescription: 'Our Juridic Affairs Department handles legal matters, church governance, and ensures compliance with regulations. We provide legal counsel, handle documentation, and maintain the legal integrity of church operations.',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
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
            <Link href="/departments" className="text-yellow-300 font-semibold">DEPARTMENTS</Link>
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
              Our <span className="text-yellow-400 font-serif italic">Departments</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover the various ministries and departments that make MEHU SHALOM a vibrant community of faith
            </p>
          </div>

          {/* Departments Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 cursor-pointer hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                onClick={() => setSelectedDept(dept)}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{dept.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{dept.name}</h3>
                  <p className="text-blue-100 text-sm leading-relaxed">{dept.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Department Modal */}
          {selectedDept && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="relative">
                  {/* Department Image */}
                  <div className="h-64 bg-cover bg-center rounded-t-2xl" style={{backgroundImage: `url(${selectedDept.image})`}}>
                    <div className="absolute inset-0 bg-black/40 rounded-t-2xl"></div>
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={() => setSelectedDept(null)}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  {/* Department Content */}
                  <div className="p-8">
                    <div className="flex items-center mb-6">
                      <span className="text-4xl mr-4">{selectedDept.icon}</span>
                      <h2 className="text-3xl font-bold text-gray-900">{selectedDept.name}</h2>
                    </div>
                    
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      {selectedDept.fullDescription}
                    </p>
                    
                    <div className="flex gap-4">
                      <button
                        onClick={() => setSelectedDept(null)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                      >
                        Close
                      </button>
                      <Link
                        href="/give"
                        className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-6 py-3 rounded-lg font-semibold transition-colors"
                        onClick={() => setSelectedDept(null)}
                      >
                        Support This Department
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Call to Action */}
          <section className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Get Involved</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-3xl mx-auto">
              Every department plays a vital role in our church community. Find your calling and join a department 
              where you can serve God and make a difference in the lives of others.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services" className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300">
                ATTEND A SERVICE
              </Link>
              <Link href="/give" className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/30 transition-colors duration-300 border border-white/30">
                SUPPORT MINISTRIES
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
