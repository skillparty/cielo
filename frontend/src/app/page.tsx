import Layout from '@/components/layout/Layout'
import Link from 'next/link'
import Image from 'next/image'
import { 
  ChevronRight, 
  Star, 
  TrendingUp, 
  Users, 
  Award,
  Clock,
  Truck,
  Shield,
  Phone,
  MapPin
} from 'lucide-react'

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[500px] sm:h-[600px] lg:h-[700px] overflow-hidden w-full">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/imgUno.png"
            alt="Carnes Premium Cielo Carnes"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-primary-900/60 to-black/40"></div>
          {/* Decorative overlay pattern */}
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px'}}></div>
        </div>

        {/* Badge Desde 2003 */}
        <div className="absolute top-6 sm:top-8 right-4 sm:right-8 lg:right-16 z-10">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 shadow-2xl">
            <div className="text-center">
              <div className="text-secondary-400 text-xs sm:text-sm font-medium tracking-wider uppercase">Desde</div>
              <div className="text-white text-2xl sm:text-3xl font-display font-bold">2003</div>
              <div className="text-white/70 text-xs mt-1">Tradición Familiar</div>
            </div>
          </div>
        </div>

        <div className="relative w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 h-full flex items-center">
          <div className="max-w-2xl">
            {/* Premium badge */}
            <div className="inline-flex items-center gap-2 bg-secondary-500/20 backdrop-blur-sm border border-secondary-400/30 rounded-full px-4 py-1.5 mb-4 sm:mb-6">
              <Award className="h-4 w-4 text-secondary-400" />
              <span className="text-secondary-300 text-sm font-medium">Calidad Premium Garantizada</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 sm:mb-6 animate-fade-in leading-tight drop-shadow-lg">
              Carnes Premium para tu Mesa
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-100 mb-6 sm:mb-8 animate-slide-up leading-relaxed drop-shadow-md">
              Más de 20 años ofreciendo la mejor selección de carnes frescas y fiambres
              de calidad superior. Tradición familiar boliviana en cada corte.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-slide-up">
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3 bg-secondary-500 text-white font-semibold rounded-lg hover:bg-secondary-400 transition-all transform hover:scale-105 shadow-strong text-sm sm:text-base"
              >
                Ver Productos
                <ChevronRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-lg hover:bg-white hover:text-primary-700 transition-all transform hover:scale-105 shadow-strong text-sm sm:text-base"
              >
                Conoce Nuestra Historia
              </Link>
            </div>
          </div>

          {/* Stats flotantes - solo en desktop */}
          <div className="hidden lg:flex flex-col gap-4 absolute right-8 xl:right-16 bottom-32">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-5 py-4 text-center shadow-xl">
              <div className="text-3xl font-bold text-white">5000+</div>
              <div className="text-white/70 text-sm">Clientes Felices</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-5 py-4 text-center shadow-xl">
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-white/70 text-sm">Productos</div>
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-24 text-white" viewBox="0 0 1440 120" fill="currentColor">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white py-8 sm:py-12 -mt-1 w-full relative">
        {/* Línea decorativa dorada */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-secondary-500 to-transparent"></div>

        <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div className="text-center group bg-neutral-50 rounded-xl p-4 sm:p-6 border border-neutral-100 hover:border-secondary-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-primary-100 to-primary-50 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform shadow-soft">
                <Truck className="h-7 w-7 sm:h-8 sm:w-8 text-primary-700" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1 sm:mb-2 text-sm sm:text-base">Envío Rápido</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-tight">Entrega el mismo día en pedidos antes de las 2PM</p>
            </div>
            <div className="text-center group bg-neutral-50 rounded-xl p-4 sm:p-6 border border-neutral-100 hover:border-secondary-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-primary-100 to-primary-50 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform shadow-soft">
                <Shield className="h-7 w-7 sm:h-8 sm:w-8 text-primary-700" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1 sm:mb-2 text-sm sm:text-base">Calidad Certificada</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-tight">Productos con los más altos estándares de calidad</p>
            </div>
            <div className="text-center group bg-neutral-50 rounded-xl p-4 sm:p-6 border border-neutral-100 hover:border-secondary-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-primary-100 to-primary-50 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform shadow-soft">
                <Users className="h-7 w-7 sm:h-8 sm:w-8 text-primary-700" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1 sm:mb-2 text-sm sm:text-base">Atención Personalizada</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-tight">Asesoramiento experto para cada cliente</p>
            </div>
            <div className="text-center group bg-neutral-50 rounded-xl p-4 sm:p-6 border border-neutral-100 hover:border-secondary-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-secondary-100 to-secondary-50 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform shadow-soft">
                <Award className="h-7 w-7 sm:h-8 sm:w-8 text-secondary-700" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1 sm:mb-2 text-sm sm:text-base">20+ Años</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-tight">De experiencia en el mercado boliviano</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-neutral-50 py-12 sm:py-16 w-full relative overflow-hidden">
        {/* Patrón de fondo sutil */}
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'repeating-linear-gradient(45deg, #8B2635 0, #8B2635 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px'}}></div>

        <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 relative">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block text-secondary-600 text-sm font-semibold tracking-wider uppercase mb-2">Selección Premium</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3 sm:mb-4">
              Productos Destacados
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto px-4">
              Descubre nuestra selección premium de carnes frescas y productos especiales
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
            {/* Product Card 1 */}
            <div className="group bg-white rounded-2xl shadow-medium hover:shadow-strong transition-all transform hover:-translate-y-2 border border-transparent hover:border-secondary-200 overflow-hidden">
              <div className="relative h-52 bg-gradient-to-br from-primary-100 via-primary-50 to-secondary-100 overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-200/30 rounded-full"></div>
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-secondary-200/30 rounded-full"></div>
                {/* Icon placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="text-4xl">🥩</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" />
                  Bestseller
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-700 transition-colors">Lomo Premium</h3>
                <p className="text-neutral-600 mb-4 text-sm">Corte tierno y jugoso, perfecto para ocasiones especiales</p>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                  <div>
                    <span className="text-xs text-neutral-500 block">Precio por Kg</span>
                    <span className="text-2xl font-bold text-primary-700">Bs. 85</span>
                  </div>
                  <Link
                    href="/shop"
                    className="bg-primary-700 text-white px-5 py-2.5 rounded-xl hover:bg-primary-600 transition-all font-medium text-sm group-hover:shadow-lg"
                  >
                    Ver Más
                  </Link>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="group bg-white rounded-2xl shadow-medium hover:shadow-strong transition-all transform hover:-translate-y-2 border border-transparent hover:border-secondary-200 overflow-hidden">
              <div className="relative h-52 bg-gradient-to-br from-secondary-100 via-secondary-50 to-primary-100 overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary-200/30 rounded-full"></div>
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-primary-200/30 rounded-full"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="text-4xl">🌭</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-primary-700 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Nuevo
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-700 transition-colors">Chorizo Artesanal</h3>
                <p className="text-neutral-600 mb-4 text-sm">Elaborado con receta tradicional y especias selectas</p>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                  <div>
                    <span className="text-xs text-neutral-500 block">Precio por Kg</span>
                    <span className="text-2xl font-bold text-primary-700">Bs. 45</span>
                  </div>
                  <Link
                    href="/shop"
                    className="bg-primary-700 text-white px-5 py-2.5 rounded-xl hover:bg-primary-600 transition-all font-medium text-sm group-hover:shadow-lg"
                  >
                    Ver Más
                  </Link>
                </div>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="group bg-white rounded-2xl shadow-medium hover:shadow-strong transition-all transform hover:-translate-y-2 border border-transparent hover:border-secondary-200 overflow-hidden">
              <div className="relative h-52 bg-gradient-to-br from-green-100 via-green-50 to-secondary-100 overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-200/30 rounded-full"></div>
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-secondary-200/30 rounded-full"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="text-4xl">🍖</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-success text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg">
                  -20% OFF
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-700 transition-colors">Pack Parrillero</h3>
                <p className="text-neutral-600 mb-4 text-sm">Selección especial para tu asado perfecto</p>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                  <div>
                    <span className="text-xs text-neutral-500 block">Precio pack</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary-700">Bs. 120</span>
                      <span className="text-sm text-neutral-400 line-through">Bs. 150</span>
                    </div>
                  </div>
                  <Link
                    href="/shop"
                    className="bg-primary-700 text-white px-5 py-2.5 rounded-xl hover:bg-primary-600 transition-all font-medium text-sm group-hover:shadow-lg"
                  >
                    Ver Más
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/shop"
              className="group inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-semibold rounded-xl hover:from-secondary-600 hover:to-secondary-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Ver Todos los Productos
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-12 sm:py-16 w-full relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-100/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-100/20 rounded-full translate-x-1/3 translate-y-1/3"></div>

        <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <span className="inline-block text-primary-600 text-sm font-semibold tracking-wider uppercase mb-3">Nuestra Historia</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4 sm:mb-6">
                Tradición Familiar desde 2003
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 mb-6 sm:mb-8 leading-relaxed">
                En Cielo Carnes, llevamos más de dos décadas siendo el proveedor de confianza
                para las familias bolivianas. Nuestra pasión por la calidad y el servicio
                excepcional nos ha convertido en líderes del sector.
              </p>
              <div className="space-y-4 sm:space-y-5 mb-8">
                <div className="flex items-start space-x-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100 hover:border-primary-200 transition-colors">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-2.5 shadow-md">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-1">Calidad Premium</h4>
                    <p className="text-neutral-600 text-sm">Seleccionamos solo los mejores cortes y productos</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100 hover:border-primary-200 transition-colors">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-2.5 shadow-md">
                    <TrendingUp className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-1">Crecimiento Constante</h4>
                    <p className="text-neutral-600 text-sm">Innovando y mejorando nuestros servicios continuamente</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100 hover:border-primary-200 transition-colors">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-2.5 shadow-md">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-1">Equipo Experto</h4>
                    <p className="text-neutral-600 text-sm">Personal capacitado para brindarte el mejor servicio</p>
                  </div>
                </div>
              </div>
              <Link
                href="/about"
                className="group inline-flex items-center justify-center px-6 py-3 bg-primary-700 text-white font-semibold rounded-xl hover:bg-primary-600 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base"
              >
                Conoce Más Sobre Nosotros
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative mt-8 lg:mt-0">
              {/* Main stats card */}
              <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-3xl h-72 sm:h-80 md:h-96 flex items-center justify-center relative overflow-hidden shadow-2xl">
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px'}}></div>
                {/* Glow effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-secondary-400/20 rounded-full blur-3xl"></div>
                <div className="text-center relative z-10">
                  <div className="text-6xl sm:text-7xl md:text-8xl font-display font-bold text-white mb-2 drop-shadow-lg">20+</div>
                  <div className="text-lg sm:text-xl md:text-2xl text-primary-100 font-medium">Años de Experiencia</div>
                  <div className="mt-4 flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-secondary-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-secondary-200">
                <div className="flex items-center gap-3">
                  <div className="bg-secondary-100 rounded-full p-2">
                    <Users className="h-6 w-6 text-secondary-600" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-neutral-900">5000+</div>
                    <div className="text-xs sm:text-sm text-neutral-500">Clientes Satisfechos</div>
                  </div>
                </div>
              </div>
              {/* Second floating card */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white rounded-2xl p-4 shadow-xl border border-primary-100 hidden sm:block">
                <div className="flex items-center gap-2">
                  <Award className="h-8 w-8 text-secondary-500" />
                  <div className="text-sm font-semibold text-neutral-700">Calidad<br/>Garantizada</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-12 sm:py-16 w-full relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-[120px] font-serif text-secondary-200/30 leading-none select-none">"</div>
        <div className="absolute bottom-10 right-10 text-[120px] font-serif text-secondary-200/30 leading-none select-none rotate-180">"</div>

        <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 relative">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block text-secondary-600 text-sm font-semibold tracking-wider uppercase mb-2">Testimonios</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3 sm:mb-4">
              Lo que Dicen Nuestros Clientes
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 px-4">
              La satisfacción de nuestros clientes es nuestra mejor carta de presentación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {/* Testimonial 1 */}
            <div className="group bg-white rounded-2xl p-6 shadow-soft hover:shadow-xl transition-all duration-300 border-t-4 border-secondary-400 relative">
              <div className="absolute -top-3 right-6 bg-secondary-400 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Verificado
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-secondary-500 fill-current" />
                ))}
              </div>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                "La mejor calidad en carnes de La Paz. Siempre frescos y con excelente atención.
                Son mi primera opción desde hace años."
              </p>
              <div className="flex items-center pt-4 border-t border-neutral-100">
                <div className="relative">
                  <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-full w-12 h-12 flex items-center justify-center ring-2 ring-secondary-300 ring-offset-2">
                    <span className="text-primary-700 font-bold">MR</span>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-neutral-900">María Rodríguez</p>
                  <p className="text-sm text-neutral-500">Cliente frecuente</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="group bg-white rounded-2xl p-6 shadow-soft hover:shadow-xl transition-all duration-300 border-t-4 border-primary-500 relative">
              <div className="absolute -top-3 right-6 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Chef Pro
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-secondary-500 fill-current" />
                ))}
              </div>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                "Excelente servicio y productos de primera. El personal siempre está dispuesto
                a asesorar sobre los mejores cortes."
              </p>
              <div className="flex items-center pt-4 border-t border-neutral-100">
                <div className="relative">
                  <div className="bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-full w-12 h-12 flex items-center justify-center ring-2 ring-primary-300 ring-offset-2">
                    <span className="text-secondary-700 font-bold">JG</span>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-neutral-900">Juan García</p>
                  <p className="text-sm text-neutral-500">Chef profesional</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="group bg-white rounded-2xl p-6 shadow-soft hover:shadow-xl transition-all duration-300 border-t-4 border-secondary-400 relative">
              <div className="absolute -top-3 right-6 bg-secondary-400 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Verificado
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-secondary-500 fill-current" />
                ))}
              </div>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                "Los embutidos artesanales son espectaculares. Se nota la calidad y el cuidado
                en cada producto. 100% recomendado."
              </p>
              <div className="flex items-center pt-4 border-t border-neutral-100">
                <div className="relative">
                  <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-full w-12 h-12 flex items-center justify-center ring-2 ring-secondary-300 ring-offset-2">
                    <span className="text-primary-700 font-bold">AF</span>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-neutral-900">Ana Fernández</p>
                  <p className="text-sm text-neutral-500">Amante de la buena cocina</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestras Sucursales */}
      <section className="bg-white py-12 sm:py-16 w-full">
        <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3 sm:mb-4">
              Nuestras Sucursales
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto px-4">
              Visítanos en cualquiera de nuestras 3 sucursales estratégicamente ubicadas en La Paz
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
            {/* Sucursal 1: 6 de Agosto */}
            <div className="group bg-white rounded-xl shadow-soft hover:shadow-strong transition-all duration-300 overflow-hidden">
              <div className="relative h-48 sm:h-56">
                <Image
                  src="/ubiUno.jpg"
                  alt="Sucursal 6 de Agosto"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-1 drop-shadow-md">
                    Sucursal 6 de Agosto
                  </h3>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <p className="text-neutral-600 text-sm sm:text-base mb-4 leading-relaxed">
                  6 de Agosto esq. Av. Independencia
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-primary-700">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">69420542</span>
                  </div>
                  <Link
                    href="https://maps.app.goo.gl/2PAXXDFaNFbnWaHJ7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-700 hover:text-primary-600 transition-colors text-sm font-medium flex items-center"
                  >
                    <MapPin className="h-4 w-4 mr-1" />
                    Ver Mapa
                  </Link>
                </div>
              </div>
            </div>

            {/* Sucursal 2: Taquiña */}
            <div className="group bg-white rounded-xl shadow-soft hover:shadow-strong transition-all duration-300 overflow-hidden">
              <div className="relative h-48 sm:h-56">
                <Image
                  src="/ubiDos.jpg"
                  alt="Sucursal Taquiña"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-1 drop-shadow-md">
                    Sucursal Taquiña
                  </h3>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <p className="text-neutral-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Av. Taquiña esq. Pasaje Coroico
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-primary-700">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">69420542</span>
                  </div>
                  <Link
                    href="https://maps.app.goo.gl/neBc583WGKntXUXz8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-700 hover:text-primary-600 transition-colors text-sm font-medium flex items-center"
                  >
                    <MapPin className="h-4 w-4 mr-1" />
                    Ver Mapa
                  </Link>
                </div>
              </div>
            </div>

            {/* Sucursal 3: Peru */}
            <div className="group bg-white rounded-xl shadow-soft hover:shadow-strong transition-all duration-300 overflow-hidden">
              <div className="relative h-48 sm:h-56">
                <Image
                  src="/ubiCuatro.jpg"
                  alt="Sucursal Peru"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-1 drop-shadow-md">
                    Sucursal Peru
                  </h3>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <p className="text-neutral-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Av. Peru esq. calle 15 de Agosto
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-primary-700">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">69420542</span>
                  </div>
                  <Link
                    href="https://maps.app.goo.gl/S58N8P7GSerMjqPz8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-700 hover:text-primary-600 transition-colors text-sm font-medium flex items-center"
                  >
                    <MapPin className="h-4 w-4 mr-1" />
                    Ver Mapa
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action para Sucursales */}
          <div className="text-center mt-8 sm:mt-12">
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-neutral-900 mb-3 sm:mb-4">
                ¿No sabes cuál sucursal te queda más cerca?
              </h3>
              <p className="text-neutral-600 mb-4 sm:mb-6 text-sm sm:text-base">
                Llámanos y te ayudamos a encontrar la sucursal más conveniente para ti
              </p>
              <a
                href="tel:+59169420542"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3 bg-primary-700 text-white font-semibold rounded-lg hover:bg-primary-600 transition-all transform hover:scale-105 shadow-medium text-sm sm:text-base"
              >
                <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Llamar Ahora: 69420542
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 py-16 sm:py-20 w-full relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px'}}></div>
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-500/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-500/10 rounded-full -translate-x-1/2 translate-y-1/2"></div>

        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <Truck className="h-4 w-4 text-secondary-400" />
            <span className="text-white/90 text-sm font-medium">Entrega a domicilio disponible</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4 sm:mb-6 leading-tight">
            ¿Listo para Disfrutar de la<br className="hidden sm:block" />
            <span className="text-secondary-400">Mejor Calidad?</span>
          </h2>
          <p className="text-lg sm:text-xl text-primary-100/90 mb-8 sm:mb-10 max-w-2xl mx-auto">
            Visítanos en nuestra tienda o realiza tu pedido por WhatsApp.
            Más de 20 años cuidando la calidad de tu mesa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-secondary-400 to-secondary-500 text-white font-bold rounded-xl hover:from-secondary-500 hover:to-secondary-600 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl text-base"
            >
              Comprar Ahora
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/59169420542"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-neutral-50 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl text-base"
            >
              <svg className="mr-2 h-5 w-5 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            <div className="flex items-center gap-2 text-white/70">
              <Shield className="h-5 w-5 text-secondary-400" />
              <span className="text-sm">Calidad Garantizada</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Clock className="h-5 w-5 text-secondary-400" />
              <span className="text-sm">Entrega Rápida</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Award className="h-5 w-5 text-secondary-400" />
              <span className="text-sm">20+ Años</span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
