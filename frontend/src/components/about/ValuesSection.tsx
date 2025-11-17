'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Award, Heart, Shield, TrendingUp } from 'lucide-react'

const values = [
  {
    icon: Shield,
    title: 'Calidad Premium',
    description: 'Rigurosos controles de calidad en cada etapa del proceso, desde la selección hasta la entrega.',
    image: '/images/about/values/calidad.jpg',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Heart,
    title: 'Tradición Familiar',
    description: 'Más de 20 años de tradición familiar, transmitiendo conocimiento y amor por nuestro trabajo.',
    image: '/images/about/values/tradicion.jpg',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Award,
    title: 'Compromiso',
    description: 'Dedicación absoluta con nuestros clientes y la comunidad boliviana.',
    image: '/images/about/values/compromiso.jpg',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: TrendingUp,
    title: 'Excelencia',
    description: 'Búsqueda constante de la perfección en productos y servicios para superar expectativas.',
    image: '/images/about/values/excelencia.jpg',
    color: 'from-green-500 to-emerald-500'
  }
]

export default function ValuesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #8B2635 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="w-full px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-neutral-900 mb-4">
            Nuestros <span className="text-primary-700">Valores</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary-700 to-transparent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto">
            Los principios que definen quiénes somos y cómo trabajamos cada día
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {values.map((value, index) => (
            <ValueCard key={index} value={value} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ValueCard({ value, index, isVisible }: { value: typeof values[0], index: number, isVisible: boolean }) {
  const Icon = value.icon

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl cursor-pointer">
        {/* Placeholder temporal - Gradient de fondo */}
        <div className={`absolute inset-0 bg-gradient-to-br ${value.color}`}></div>
        {/* Descomentar cuando subas la imagen:
        <Image
          src={value.image}
          alt={value.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-60 group-hover:opacity-70 transition-opacity duration-300`}></div>
        */}
        
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center p-8 text-center text-white">
          {/* Icon */}
          <motion.div
            className="mb-6 p-4 bg-white/20 backdrop-blur-sm rounded-full"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-12 h-12" />
          </motion.div>
          
          {/* Title */}
          <h3 className="text-2xl lg:text-3xl font-extrabold mb-4 drop-shadow-lg">
            {value.title}
          </h3>
          
          {/* Description */}
          <p className="text-white/95 leading-relaxed max-w-md drop-shadow-md">
            {value.description}
          </p>
          
          {/* Decorative Line */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/50 rounded-full"
            initial={{ width: 0 }}
            animate={isVisible ? { width: 64 } : {}}
            transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  )
}
