'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

export default function ServicesClient() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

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
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Comprehensive sourcing consultancy and management solutions for industrial equipment and materials
          </motion.p>
        </div>
      </motion.section>

      {/* Service Overview Section */}
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Expert Sourcing Consultancy
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                At Parisara Associates, we specialize in bridging the gap between manufacturers and industrial clients. Our comprehensive sourcing consultancy services ensure reliable access to high-quality materials and equipment, backed by decades of industry expertise.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                We provide end-to-end solutions from initial consultation through to final delivery, managing complex supply chains and ensuring compliance with industry standards. Our tailored approach addresses the unique needs of rail, construction, and energy sectors.
              </p>
              <p className="text-lg text-gray-600">
                Trust us to optimize your procurement processes, reduce costs, and ensure timely delivery of critical materials and equipment.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kdXN0cmlhbCUyMHNvdXJjaW5nfGVufDB8fDB8fHww"
                alt="Industrial sourcing and supply chain management"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Material Expertise Section */}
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
              Material Expertise & Equipment Sourcing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized sourcing solutions for critical industrial materials and equipment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Iron & Steel Equipment',
                description: 'Comprehensive sourcing and management of iron and steel products for structural applications, manufacturing needs, and industrial construction. We ensure quality standards and competitive pricing.',
                icon: '🏗️',
                benefits: ['Structural integrity', 'Cost-effective sourcing', 'Quality assurance']
              },
              {
                title: 'Copper Materials',
                description: 'Expert procurement of copper products for electrical applications, wiring, and industrial uses. Our network ensures reliable supply chains for copper-based equipment and materials.',
                icon: '⚡',
                benefits: ['Electrical conductivity', 'Corrosion resistance', 'Versatile applications']
              },
              {
                title: 'Ceramics Equipment',
                description: 'Specialized sourcing of ceramic components for high-temperature applications, insulation, and durable industrial equipment. We connect you with premium ceramic manufacturers.',
                icon: '🏺',
                benefits: ['Thermal resistance', 'Durability', 'Precision engineering']
              },
              {
                title: 'Silicone-Based Equipment',
                description: 'Advanced silicone products and equipment for sealing, insulation, and specialized manufacturing. Our expertise covers silicone-based solutions for diverse industrial needs.',
                icon: '🔧',
                benefits: ['Flexibility', 'Temperature resistance', 'Chemical stability']
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                <ul className="text-sm text-gray-500">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center mb-1">
                      <span className="text-blue-600 mr-2">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Sector-Specific Solutions */}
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
              Sector-Specific Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored sourcing consultancy services designed for the unique requirements of key industries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                sector: 'Rail Industry',
                description: 'Specialized sourcing for railway infrastructure, signaling equipment, track components, and maintenance materials. We ensure compliance with rail standards and safety requirements.',
                solutions: ['Track materials', 'Signaling equipment', 'Rolling stock components', 'Maintenance supplies']
              },
              {
                sector: 'Construction',
                description: 'Comprehensive material sourcing for construction projects, including structural steel, copper wiring, ceramic tiles, and silicone sealants. We optimize supply chains for construction timelines.',
                solutions: ['Structural materials', 'Electrical systems', 'Finishing materials', 'Sealing solutions']
              },
              {
                sector: 'Energy Sector',
                description: 'Expert procurement for power generation, transmission, and renewable energy projects. Our network covers equipment for traditional and sustainable energy solutions.',
                solutions: ['Power generation equipment', 'Transmission materials', 'Renewable energy components', 'Insulation systems']
              }
            ].map((sector, index) => (
              <motion.div
                key={sector.sector}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8 rounded-lg"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {sector.sector}
                </h3>
                <p className="text-gray-600 mb-6">
                  {sector.description}
                </p>
                <h4 className="text-lg font-medium text-gray-900 mb-3">Key Solutions:</h4>
                <ul className="space-y-2">
                  {sector.solutions.map((solution, i) => (
                    <li key={i} className="flex items-center text-gray-600">
                      <span className="text-blue-600 mr-2">✓</span>
                      {solution}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Service Process Timeline */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-blue-50"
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
              Our Service Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach to sourcing consultancy that ensures quality, efficiency, and satisfaction
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-600 h-full"></div>

            <div className="space-y-12">
              {[
                {
                  step: '01',
                  title: 'Consultation & Assessment',
                  description: 'We begin with a comprehensive consultation to understand your specific requirements, project scope, and industry standards. Our experts assess your needs and provide tailored recommendations.'
                },
                {
                  step: '02',
                  title: 'Strategic Sourcing',
                  description: 'Leveraging our extensive network of manufacturers and suppliers, we identify and evaluate potential sources for your required materials and equipment, ensuring quality and reliability.'
                },
                {
                  step: '03',
                  title: 'Supply Chain Management',
                  description: 'We manage the entire procurement process, including negotiations, quality control, logistics coordination, and compliance verification to ensure seamless delivery.'
                },
                {
                  step: '04',
                  title: 'Delivery & Support',
                  description: 'Final delivery with ongoing support, documentation, and quality assurance. We provide post-delivery services and maintain relationships for future needs.'
                }
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="md:w-1/2 p-6">
                    <div className="bg-white p-8 rounded-lg shadow-md">
                      <div className="text-3xl font-bold text-blue-600 mb-4">{process.step}</div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                        {process.title}
                      </h3>
                      <p className="text-gray-600">
                        {process.description}
                      </p>
                    </div>
                  </div>
                  <div className="md:w-1/2 flex justify-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {process.step}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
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
            Ready to Optimize Your Sourcing?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Contact us today for a consultation and discover how our expert sourcing consultancy can streamline your procurement processes and ensure reliable access to quality materials.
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