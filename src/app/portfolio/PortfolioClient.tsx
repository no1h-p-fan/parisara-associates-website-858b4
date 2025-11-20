'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function PortfolioClient() {
  const [selectedSector, setSelectedSector] = useState('all');

  const sectors = [
    { id: 'all', label: 'All Projects' },
    { id: 'rail', label: 'Rail' },
    { id: 'construction', label: 'Construction' },
    { id: 'energy', label: 'Energy' }
  ];

  const featuredProjects = [
    {
      id: 1,
      title: 'High-Speed Rail Infrastructure Project',
      sector: 'rail',
      description: 'Comprehensive sourcing and management of steel components for a major high-speed rail corridor, ensuring compliance with international safety standards.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFpbCUyMHRyYWNrfGVufDB8fDB8fHww',
      results: 'Delivered 15,000 tons of specialized rail steel, 98% on-time delivery, 25% cost savings'
    },
    {
      id: 2,
      title: 'Urban Construction Complex',
      sector: 'construction',
      description: 'End-to-end material sourcing for a multi-building urban development project, including structural steel, copper wiring, and ceramic finishes.',
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29uc3RydWN0aW9uJTIwc2l0ZXxlbnwwfHwwfHx8MA%3D%3D',
      results: 'Managed procurement for 500,000 sq ft development, coordinated 50+ suppliers, achieved 30% efficiency improvement'
    },
    {
      id: 3,
      title: 'Renewable Energy Grid Expansion',
      sector: 'energy',
      description: 'Strategic sourcing of copper conductors and silicone insulators for a large-scale solar and wind energy transmission network.',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c29sYXIlMjBwYW5lbHN8ZW58MHx8MHx8fDA%3D',
      results: 'Supplied materials for 200MW capacity expansion, reduced installation time by 40%, ensured 99.9% reliability'
    }
  ];

  const allProjects = [
    ...featuredProjects,
    {
      id: 4,
      title: 'Railway Signaling System Upgrade',
      sector: 'rail',
      description: 'Procurement of advanced signaling equipment and copper cabling for railway modernization project.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFpbCUyM3NpZ25hbGluZ3xlbnwwfHwwfHx8MA%3D%3D',
      results: 'Upgraded 150km of track signaling, improved safety metrics by 45%'
    },
    {
      id: 5,
      title: 'Commercial Building Framework',
      sector: 'construction',
      description: 'Structural steel and ceramic material sourcing for high-rise commercial development.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3RlZWwlMjBmcmFtZXxlbnwwfHwwfHx8MA%3D%3D',
      results: 'Completed framework for 40-story building, met LEED certification standards'
    },
    {
      id: 6,
      title: 'Power Transmission Infrastructure',
      sector: 'energy',
      description: 'Silicone-based insulators and copper conductors for high-voltage transmission lines.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cG93ZXIlMjBsaW5lc3xlbnwwfHwwfHx8MA%3D%3D',
      results: 'Enhanced grid capacity by 300MW, reduced transmission losses by 15%'
    },
    {
      id: 7,
      title: 'Metro Rail Expansion',
      sector: 'rail',
      description: 'Comprehensive material sourcing for urban metro rail extension project.',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?fm=jpg&q=60&w=3000&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWV0cm8lMjByYWlsfGVufDB8fDB8fHww',
      results: 'Extended 25km metro line, served 500,000 daily commuters'
    },
    {
      id: 8,
      title: 'Industrial Complex Development',
      sector: 'construction',
      description: 'Multi-phase construction project requiring diverse material sourcing.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kdXN0cmlhbCUyMGNvbXBseHxlbnwwfHwwfHx8MA%3D%3D',
      results: 'Developed 1.2 million sq ft industrial space, created 2,000 jobs'
    },
    {
      id: 9,
      title: 'Wind Farm Equipment Supply',
      sector: 'energy',
      description: 'Specialized sourcing for wind turbine components and electrical systems.',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2luZCUyBmFybXxlbnwwfHwwfHx8MA%3D%3D',
      results: 'Supplied components for 100 turbines, generated 250MW clean energy'
    }
  ];

  const filteredProjects = selectedSector === 'all'
    ? allProjects
    : allProjects.filter(project => project.sector === selectedSector);

  const testimonials = [
    {
      quote: "Parisara Associates transformed our sourcing strategy, delivering consistent quality and significant cost savings across our rail infrastructure projects.",
      author: "Rajesh Kumar",
      position: "Procurement Director",
      company: "Indian Railways Corporation",
      logo: "🏗️"
    },
    {
      quote: "Their expertise in industrial materials and deep understanding of construction timelines helped us complete our commercial complex ahead of schedule.",
      author: "Priya Sharma",
      position: "Project Manager",
      company: "Metro Construction Ltd",
      logo: "🏢"
    },
    {
      quote: "Reliable partners for our energy sector needs. Their network and knowledge of specialized equipment ensured seamless project execution.",
      author: "Amit Patel",
      position: "Operations Head",
      company: "Green Energy Solutions",
      logo: "⚡"
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "98%", label: "On-Time Delivery" },
    { number: "25%", label: "Average Cost Savings" },
    { number: "15+", label: "Years Experience" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-blue-50 to-white py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Showcasing successful sourcing projects across rail, construction, and energy sectors
          </motion.p>
        </div>
      </motion.section>

      {/* Featured Projects Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Featured Case Studies
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world examples of our successful sourcing consultancy projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <div className="text-sm text-blue-600 font-semibold uppercase mb-2">
                    {project.sector}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>
                  <div className="text-sm text-gray-500">
                    <strong>Results:</strong> {project.results}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Project Gallery with Filtering */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Project Showcase
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Explore our comprehensive portfolio of successful projects
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              {sectors.map((sector) => (
                <button
                  key={sector.id}
                  onClick={() => setSelectedSector(sector.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    selectedSector === sector.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  {sector.label}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <div className="text-sm text-blue-600 font-semibold uppercase mb-2">
                    {project.sector}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>
                  <div className="text-sm text-gray-500">
                    <strong>Results:</strong> {project.results}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Client Testimonials */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Client Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What our clients say about our sourcing consultancy services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8 rounded-lg"
              >
                <div className="text-4xl mb-4">{testimonial.logo}</div>
                <blockquote className="text-gray-700 mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-600">{testimonial.position}</div>
                  <div className="text-sm text-blue-600">{testimonial.company}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Success Metrics */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-blue-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Proven Track Record
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Measurable results from our sourcing consultancy expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Call-to-Action Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-900 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Discover how our expert sourcing consultancy can optimize your procurement processes and ensure reliable access to quality industrial materials.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg"
            >
              Schedule Consultation
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}