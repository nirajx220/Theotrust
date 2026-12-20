import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Heart, Users, BookOpen, Home, Lightbulb, Briefcase, MapPin, Calendar, ArrowRight } from 'lucide-react';

const ProgramsPage = () => {
  const [selectedProgram, setSelectedProgram] = useState('all');

  // Scroll to section on mount if hash exists
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  const programs = [
    {
      id: 'ukraine',
      category: 'Emergency Relief',
      icon: <Globe className="w-12 h-12" />,
      title: 'Support to Ukraine',
      subtitle: 'Emergency Educational Support',
      description: 'Theo Trust works with two kindergartens in Ukraine and supports refugee families with children in the UK.',
      image: 'https://www.theotrust.org/wp-content/uploads/2025/11/N66.3.jpeg',
      stats: [
        { number: '2', label: 'Kindergartens supported'},
        { number: 'Nearly 200', label: 'Daily attendees at No. 91'},
        { number: '2017', label: 'Education assistance since'}
      ],
      features: [
        {
          icon: <Home className="w-6 h-6" />,
          title: 'Kindergarten Support',
          description: 'Working with kindergartens in Cherkasy and Mykolaiv'
        },
        {
          icon: <Heart className="w-6 h-6" />,
          title: 'Learning Materials',
          description: 'Materials for classrooms and air-raid shelters'
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: 'Family Support Services',
          description: 'Helping refugee families with children arriving in the UK'
        },
        {
          icon: <BookOpen className="w-6 h-6" />,
          title: 'UK Education',
          description: 'Helping children from Ukraine spend a year studying in the UK'
        }
      ],
      locations: ['Cherkasy', 'Mykolaiv'],
      impact: 'Theo Trust has supplied learning materials for classrooms and shelters at two kindergartens in Ukraine.',
      howToHelp: [
        'Donate to support Theo Trust',
      ]
    },
    {
      id: 'philippines',
      category: 'International Aid',
      icon: <Globe className="w-12 h-12" />,
      title: 'Support in the Philippines',
      subtitle: 'Educational Support',
      description: 'Theo Trust has offered guidance and small financial help to support two children in the Philippines with their studies.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop',
      stats: [{ number: '2', label: 'Children helped' }, { number: 'Guidance', label: 'Careful advice' }, { number: 'Study', label: 'Opportunities supported' }],
      features: [{ icon: <Heart className="w-6 h-6" />, title: 'Financial Help', description: 'Small financial help for education' }, { icon: <Users className="w-6 h-6" />, title: 'Guidance', description: 'Careful guidance for the family' }, { icon: <BookOpen className="w-6 h-6" />, title: 'Study Opportunities', description: 'Helping both children access study' }],
      locations: ['Philippines'],
      impact: 'Guidance and small financial help have helped two children access study opportunities.',
      howToHelp: ['Donate to support Theo Trust']
    },
    {
      id: 'india',
      category: 'Educational Development',
      icon: <BookOpen className="w-12 h-12" />,
      title: 'Assistance in India',
      subtitle: 'Education in India',
      description: 'Theo Trust contributes to Project Mala and supports further education for young people in India.',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop',
      stats: [{ number: '1,400', label: 'Children at Project Mala schools' }, { number: '6', label: 'Project Mala schools' }, { number: '2', label: 'Young people funded at university' }],
      features: [{ icon: <BookOpen className="w-6 h-6" />, title: 'Project Mala', description: 'Contributing to education for rural children' }, { icon: <Users className="w-6 h-6" />, title: 'University Support', description: 'Funding further education in India' }, { icon: <Globe className="w-6 h-6" />, title: 'Further Education', description: 'Opportunities for students who spent a year in the UK' }],
      locations: ['India'],
      impact: 'Theo Trust contributes to Project Mala and supports further education in India.',
      howToHelp: ['Donate to support Theo Trust']
    },
    {
      id: 'british-children',
      category: 'Youth Development',
      icon: <Briefcase className="w-12 h-12" />,
      title: 'Help to British Children',
      subtitle: 'Helping vulnerable young people',
      description: 'Theo Trust works with families, social services and schools to support vulnerable children and help with boarding school applications.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop',
            stats: [{ number: '22', label: 'Years of experience as a boarding school head for the founder' }],
      features: [{ icon: <Users className="w-6 h-6" />, title: 'Working Together', description: 'Working with parents, social services and schools' }, { icon: <BookOpen className="w-6 h-6" />, title: 'School Applications', description: 'Help with applications to boarding schools' }, { icon: <Lightbulb className="w-6 h-6" />, title: 'Individual Needs', description: 'Finding ways to suit children at risk' }],
      locations: ['United Kingdom'],
      impact: 'Theo Trust describes support for vulnerable children, including help with applications to state and independent boarding schools.',
      howToHelp: ['Get in touch to offer help', 'Donate to support Theo Trust']
    },
    {
      id: 'conflict',
      category: 'Crisis Response',
      icon: <Heart className="w-12 h-12" />,
      title: 'Help to Children in Conflict',
      subtitle: 'Supporting Ukrainian families',
      description: 'Theo Trust is working to assist families arriving in the UK from Ukraine, focusing on those with children.',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop',
      stats: [{ number: '2017', label: 'Education assistance for Ukrainian children began' }],
      features: [{ icon: <BookOpen className="w-6 h-6" />, title: 'Education Support', description: 'Assistance with education for children from Ukraine' }, { icon: <Globe className="w-6 h-6" />, title: 'Time in the UK', description: 'Several children spent a year in the UK for education' }, { icon: <Users className="w-6 h-6" />, title: 'Family Assistance', description: 'Working to assist families, particularly those with children' }],
      locations: ['United Kingdom'],
      impact: 'Theo Trust has assisted several Ukrainian children with education and is working to help families arriving in the UK after the invasion.',
      howToHelp: ['Donate to support Theo Trust', 'Get in touch to offer help']
    }
  ];

  const filteredPrograms = selectedProgram === 'all' 
    ? programs 
    : programs.filter(p => p.id === selectedProgram);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-teal-500 bg-opacity-20 rounded-full px-4 py-2 mb-6">
              <Globe className="w-4 h-4 text-teal-400" />
              <span className="text-sm font-semibold">GLOBAL IMPACT</span>
            </div>
            <h1 className="text-5xl font-serif font-bold mb-6">Our Programs</h1>
            <p className="text-xl text-gray-300">
              Comprehensive educational initiatives designed to create lasting change in children's lives worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Program Filter */}
      <section className="bg-white py-8 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setSelectedProgram('all')}
              className={`px-6 py-3 rounded-full font-semibold transition ${
                selectedProgram === 'all' 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Programs
            </button>
            <button 
              onClick={() => setSelectedProgram('ukraine')}
              className={`px-6 py-3 rounded-full font-semibold transition ${
                selectedProgram === 'ukraine' 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🇺🇦 Ukraine
            </button>
            <button 
              onClick={() => setSelectedProgram('philippines')}
              className={`px-6 py-3 rounded-full font-semibold transition ${
                selectedProgram === 'philippines' 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🇵🇭 Philippines
            </button>
            <button 
              onClick={() => setSelectedProgram('india')}
              className={`px-6 py-3 rounded-full font-semibold transition ${
                selectedProgram === 'india' 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🇮🇳 India
            </button>
            <button 
              onClick={() => setSelectedProgram('british-children')}
              className={`px-6 py-3 rounded-full font-semibold transition ${
                selectedProgram === 'british-children' 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🇬🇧 British Children
            </button>
            <button 
              onClick={() => setSelectedProgram('conflict')}
              className={`px-6 py-3 rounded-full font-semibold transition ${
                selectedProgram === 'conflict' 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🕊️ Conflict Zones
            </button>
          </div>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPrograms.map((program, index) => (
            <div 
              key={program.id} 
              id={program.id}
              className={`scroll-mt-20 ${index > 0 ? 'mt-20' : ''}`}
            >
              {/* Program Header */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-6 md:p-8">
                    <div className="inline-block bg-gray-900 rounded-2xl p-3 mb-3">
                      <div className="text-white">{program.icon}</div>
                    </div>
                    <div className="text-sm font-semibold text-teal-600 mb-2">{program.category}</div>
                    <h2 className="text-4xl font-serif font-bold text-gray-900 mb-3">{program.title}</h2>
                    <p className="text-xl text-gray-600 mb-6">{program.subtitle}</p>
                    <p className="text-gray-700 mb-8">{program.description}</p>
                    
                    <div className="flex flex-wrap gap-3 mb-8">
                      {program.locations.map((location, idx) => (
                        <div key={idx} className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-full">
                          <MapPin className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-700">{location}</span>
                        </div>
                      ))}
                    </div>

                    <button className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition font-semibold inline-flex items-center space-x-2">
                      <span>Support This Program</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="relative h-96 md:h-auto">
                    <img 
                      src={program.image} 
                  alt={program.id === 'ukraine' ? 'Flower painting from children at No. 66 Kindergarten' : ['philippines', 'india'].includes(program.id) ? 'Books' : program.id === 'british-children' ? 'Students in a classroom' : 'Books on library shelves'}
                      className={program.id === 'ukraine' ? 'absolute inset-0 w-full h-full object-cover object-[center_25%] bg-slate-100' : 'w-full h-full object-cover'}
                    />
                    {program.id === 'ukraine' && <span className="absolute bottom-4 left-4 rounded-full bg-slate-900/80 px-3 py-1 text-sm text-white">Artwork from No. 66 Kindergarten</span>}
                  </div>
                </div>

                {/* Stats */}
          <div className={program.stats.length === 1 ? 'grid gap-4 p-6 bg-gray-50 border-t' : 'grid md:grid-cols-3 gap-4 p-6 bg-gray-50 border-t'}>
                  {program.stats.map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                      <p className="text-gray-600">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className={program.features.length === 3 ? 'mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6'}>
                {program.features.map((feature, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
                    <div className="bg-teal-100 rounded-xl p-3 inline-block mb-4">
                      <div className="text-teal-600">{feature.icon}</div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>

              {/* Impact & How to Help */}
              <div className="mt-12 grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Impact</h3>
                  <p className="text-gray-700">{program.impact}</p>
                </div>

                <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">How You Can Help</h3>
                  <ul className="space-y-3">
                    {program.howToHelp.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="text-slate-600 mt-1">✓</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Our work in focus</h2>
            <p className="text-xl text-gray-600">A closer look at Theo Trust's education support</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <article className="bg-gray-50 rounded-2xl p-8"><p className="text-sm font-semibold text-teal-600 mb-3">Ukraine</p><h3 className="text-xl font-bold text-gray-900 mb-4">Learning in Ukraine</h3><p className="text-gray-700">Theo Trust has supplied learning materials for kindergarten classrooms and shelters.</p></article>
              <article className="bg-gray-50 rounded-2xl p-8"><p className="text-sm font-semibold text-teal-600 mb-3">United Kingdom</p><h3 className="text-xl font-bold text-gray-900 mb-4">School guidance</h3><p className="text-gray-700">Working with parents, social services and schools, Theo Trust helps with boarding school applications.</p></article>
              <article className="bg-gray-50 rounded-2xl p-8"><p className="text-sm font-semibold text-teal-600 mb-3">Philippines</p><h3 className="text-xl font-bold text-gray-900 mb-4">Study opportunities</h3><p className="text-gray-700">Guidance and small financial help have supported study opportunities for two children.</p></article>
              </div>
              </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">Make a Difference Today</h2>
          <p className="text-xl text-gray-300 mb-8">
            Your support helps us continue providing life-changing educational opportunities to children worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/donate" className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition font-semibold flex items-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>Donate Now</span>
            </Link>
            <Link to="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-gray-900 transition font-semibold">
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramsPage;