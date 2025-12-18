'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Users, Award, Heart } from 'lucide-react'

const teamImages = [
  {
    src: '/images/about/team/team-1.jpg',
    title: 'Nuestro Equipo en Acción',
    description: 'Profesionales dedicados trabajando con pasión',
    placeholder: 'bg-gradient-to-br from-red-600 to-pink-700'
  },
  {
    src: '/images/about/team/team-2.jpg',
    title: 'Proceso de Producción',
    description: 'Calidad en cada etapa del proceso',
    placeholder: 'bg-gradient-to-br from-blue-600 to-indigo-700'
  },
  {
    src: '/images/about/team/team-3.jpg',
    title: 'Productos Premium',
    description: 'Excelencia en cada producto que ofrecemos',
    placeholder: 'bg-gradient-to-br from-green-600 to-teal-700'
  }
]

export default function TeamSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-gradient-to-b from-neutral-50 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-100 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-100 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

      <div className="w-full px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-neutral-900 mb-4">
            Nuestro <span className="text-primary-700">Equipo</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary-700 to-transparent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto">
            Personas apasionadas comprometidas con la excelencia y calidad en cada producto
          </p>
        </motion.div>

        {/* Team Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 mb-16">
          {teamImages.map((item, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="relative h-72 lg:h-80 rounded-2xl overflow-hidden shadow-xl">
                {/* Placeholder temporal */}
                <div className={`absolute inset-0 ${item.placeholder}`} />
                {/* Descomentar cuando subas la imagen:
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform transition-transform duration-300 group-hover:translate-y-0 translate-y-2">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/90 text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-xl text-center border-t-4 border-primary-700">
            <Users className="w-12 h-12 text-primary-700 mx-auto mb-4" />
            <div className="text-4xl font-extrabold text-neutral-900 mb-2">20+</div>
            <div className="text-neutral-600 font-medium">Profesionales Dedicados</div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl text-center border-t-4 border-secondary-500">
            <Award className="w-12 h-12 text-secondary-600 mx-auto mb-4" />
            <div className="text-4xl font-extrabold text-neutral-900 mb-2">25+</div>
            <div className="text-neutral-600 font-medium">Años de Experiencia</div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl text-center border-t-4 border-red-500">
            <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <div className="text-4xl font-extrabold text-neutral-900 mb-2">100%</div>
            <div className="text-neutral-600 font-medium">Pasión y Compromiso</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
