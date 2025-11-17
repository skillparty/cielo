'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const milestones = [
  { 
    year: '2003', 
    title: 'Fundación', 
    desc: 'Inicio como negocio familiar en La Paz',
    image: '/images/about/story/historia-1.jpg',
    placeholder: 'bg-gradient-to-br from-amber-600 to-orange-700'
  },
  { 
    year: '2012', 
    title: 'Expansión', 
    desc: 'Ampliación de productos y servicios',
    image: '/images/about/story/historia-2.jpg',
    placeholder: 'bg-gradient-to-br from-blue-600 to-cyan-700'
  },
  { 
    year: '2024', 
    title: 'Presente', 
    desc: 'Líder en calidad y servicio',
    image: '/images/about/story/historia-3.jpg',
    placeholder: 'bg-gradient-to-br from-green-600 to-emerald-700'
  }
]

export default function OurStory() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-gradient-to-b from-white to-neutral-50">
      <div className="w-full px-4 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-neutral-900 mb-4">
            Nuestra <span className="text-primary-700">Trayectoria</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary-700 to-transparent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto">
            Una historia de dedicación, calidad y compromiso con nuestros clientes
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="w-full">
          {milestones.map((milestone, index) => (
            <TimelineItem 
              key={index} 
              milestone={milestone} 
              index={index}
              isLast={index === milestones.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ milestone, index, isLast }: { milestone: typeof milestones[0], index: number, isLast: boolean }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className="relative mb-16 last:mb-0"
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
        {/* Image */}
        <motion.div 
          className={`relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-2xl ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {/* Placeholder temporal - reemplazar cuando subas imagen real */}
          <div className={`absolute inset-0 ${milestone.placeholder}`} />
          {/* Descomentar cuando subas la imagen:
          <Image
            src={milestone.image}
            alt={milestone.title}
            fill
            className="object-cover"
          />
          */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          
          {/* Year Badge */}
          <motion.div 
            className="absolute top-4 left-4 bg-primary-700 text-white px-6 py-3 rounded-full font-bold text-xl shadow-xl"
            initial={{ scale: 0 }}
            animate={isVisible ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
          >
            {milestone.year}
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div 
          className={`${isEven ? 'lg:order-2' : 'lg:order-1'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-white p-8 rounded-xl shadow-xl border-l-4 border-primary-700">
            <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-4">
              {milestone.title}
            </h3>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {milestone.desc}
            </p>
            
            {/* Decorative Element */}
            <div className="mt-6 flex items-center space-x-2">
              <div className="h-1 w-16 bg-gradient-to-r from-primary-700 to-primary-400 rounded-full"></div>
              <div className="h-1 w-8 bg-gradient-to-r from-primary-400 to-primary-200 rounded-full"></div>
              <div className="h-1 w-4 bg-primary-200 rounded-full"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Connecting Line */}
      {!isLast && (
        <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full h-16 w-0.5 bg-gradient-to-b from-primary-700 to-primary-300"></div>
      )}
    </motion.div>
  )
}
