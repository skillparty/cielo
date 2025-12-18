'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { authService } from '@/services/authService'
import { Mail, Phone, User, CheckCircle, Loader2 } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState<'form' | 'verify'>('form')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [verificationMethod, setVerificationMethod] = useState<'email' | 'whatsapp'>('whatsapp')
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  })

  const [verificationCode, setVerificationCode] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Validar campos
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
        setError('Por favor completa todos los campos')
        setLoading(false)
        return
      }

      // Enviar código de verificación
      const response = await authService.sendVerificationCode({
        email: formData.email,
        phone: formData.phone,
        method: verificationMethod
      })

      if (response.success) {
        setStep('verify')
      } else {
        setError(response.message || 'Error al enviar el código')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al enviar el código de verificación')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await authService.verifyCode({
        email: formData.email,
        phone: formData.phone,
        code: verificationCode
      })

      if (response.success) {
        // Registrar usuario
        await authService.register({
          ...formData,
          verificationType: verificationMethod
        })
        
        router.push('/')
      } else {
        setError('Código de verificación incorrecto')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al verificar el código')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    // Implementar OAuth con Google
    console.log('Google login')
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/20 py-8 sm:py-12 px-4">
        <div className="max-w-xl mx-auto">
          {/* Logo/Brand section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-primary-700 mb-3">
              Cielo Carnes
            </h1>
            <p className="text-neutral-600 text-lg">
              Calidad premium en cada corte
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-strong p-6 sm:p-8 md:p-10 border border-neutral-100">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-neutral-900 mb-2">
                Crear Cuenta
              </h2>
              <p className="text-neutral-600 text-sm sm:text-base">
                Únete a Cielo Carnes y disfruta de nuestros productos premium
              </p>
            </div>

            {step === 'form' ? (
              <>
                {/* Google Login Button */}
                <button
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors mb-6 font-medium"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continuar con Google
                </button>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-neutral-500">O registrarse con email</span>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-1">
                        Nombres *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border-2 border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all hover:border-neutral-300 bg-white"
                          placeholder="Juan"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-neutral-700 mb-1">
                        Apellidos *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border-2 border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all hover:border-neutral-300 bg-white"
                          placeholder="Pérez"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                      Correo Electrónico *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="juan@ejemplo.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1">
                      Celular *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="69420542"
                      />
                    </div>
                  </div>

                  {/* Verification Method */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Método de verificación
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setVerificationMethod('whatsapp')}
                        className={`py-2 px-4 rounded-lg border-2 transition-all ${
                          verificationMethod === 'whatsapp'
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-neutral-300 hover:border-neutral-400'
                        }`}
                      >
                        WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={() => setVerificationMethod('email')}
                        className={`py-2 px-4 rounded-lg border-2 transition-all ${
                          verificationMethod === 'email'
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-neutral-300 hover:border-neutral-400'
                        }`}
                      >
                        Email
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary-700 text-white py-3.5 px-4 rounded-lg font-semibold hover:bg-primary-600 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center shadow-medium hover:shadow-strong"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin h-5 w-5 mr-2" />
                        Enviando código...
                      </>
                    ) : (
                      'Continuar'
                    )}
                  </button>
                </form>
              </>
            ) : (
              <>
                {/* Verification Step */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-primary-700" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    Código enviado
                  </h3>
                  <p className="text-neutral-600">
                    Hemos enviado un código de verificación a tu {verificationMethod === 'whatsapp' ? 'WhatsApp' : 'correo electrónico'}
                  </p>
                </div>

                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleVerifyCode} className="space-y-4">
                  <div>
                    <label htmlFor="code" className="block text-sm font-medium text-neutral-700 mb-1">
                      Código de verificación
                    </label>
                    <input
                      id="code"
                      type="text"
                      required
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      className="w-full px-4 py-4 border-2 border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-primary-600 text-center text-2xl tracking-widest font-semibold transition-all hover:border-neutral-300 bg-white"
                      placeholder="000000"
                      maxLength={6}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary-700 text-white py-3.5 px-4 rounded-lg font-semibold hover:bg-primary-600 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center shadow-medium hover:shadow-strong"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin h-5 w-5 mr-2" />
                        Verificando...
                      </>
                    ) : (
                      'Verificar código'
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="w-full text-neutral-600 hover:text-primary-700 py-2 text-sm font-medium transition-colors"
                  >
                    ← Volver atrás
                  </button>
                </form>
              </>
            )}

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-neutral-600 text-sm">
                ¿Ya tienes cuenta?{' '}
                <Link href="/login" className="text-primary-700 hover:text-primary-600 font-semibold">
                  Iniciar sesión
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
