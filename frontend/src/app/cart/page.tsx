'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import { useCart } from '@/hooks/useCart';
import { Minus, Plus, Trash2, ArrowLeft, QrCode, Loader2 } from 'lucide-react';
import { cartService } from '@/services/cartService';

export default function CartPage() {
  const { cart, loading, updateCartItem, removeFromCart, refreshCart } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [phone, setPhone] = useState('');
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    await updateCartItem(itemId, newQuantity);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;

    try {
      setCheckingOut(true);
      await cartService.checkoutQr(phone);
      setCheckoutStatus('success');
    } catch (error) {
      console.error('Error during checkout:', error);
      setCheckoutStatus('error');
    } finally {
      setCheckingOut(false);
    }
  };

  if (loading && cart.items.length === 0) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex justify-center items-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#8B2635]" />
        </div>
      </Layout>
    );
  }

  if (cart.items.length === 0) {
    return (
      <Layout>
        <div className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <QrCode className="w-10 h-10 text-gray-400" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Tu carrito está vacío</h1>
              <p className="text-gray-500 mb-8">
                Agrega algunos productos deliciosos para comenzar tu pedido.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-[#8B2635] hover:bg-[#7A222F] transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Volver a la Tienda
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 font-serif">Tu Carrito de Compras</h1>

          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <ul className="divide-y divide-gray-200">
                  {cart.items.map((item) => (
                    <li key={item.id} className="p-6 flex flex-col sm:flex-row gap-6">
                      <div className="relative w-full sm:w-32 h-32 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        {item.product.media?.[0] ? (
                          <Image
                            src={item.product.media[0].original_url}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            No image
                          </div>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="text-lg font-medium text-gray-900">
                              <Link href={`/products/${item.product.id}`} className="hover:text-[#8B2635]">
                                {item.product.name}
                              </Link>
                            </h3>
                            <p className="text-lg font-bold text-[#8B2635]">
                              Bs {item.price}
                            </p>
                          </div>
                          <p className="mt-1 text-sm text-gray-500">{item.product.unit_type}</p>
                        </div>

                        <div className="flex justify-between items-center mt-4">
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="p-2 text-gray-600 hover:text-[#8B2635] disabled:opacity-50"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-4 py-1 text-gray-900 font-medium min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="p-2 text-gray-600 hover:text-[#8B2635]"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors p-2"
                            title="Eliminar producto"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5 mt-8 lg:mt-0">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-24">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Resumen del Pedido</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>Bs {cart.total}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Envío</span>
                    <span>Calculado al finalizar</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-gray-900">
                    <span>Total Estimado</span>
                    <span>Bs {cart.total}</span>
                  </div>
                </div>

                {checkoutStatus === 'success' ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <QrCode className="w-12 h-12 text-green-600 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-green-800 mb-2">¡QR Enviado!</h3>
                    <p className="text-green-700 text-sm mb-4">
                      Hemos enviado el código QR con el monto total a <strong>{phone}</strong>.
                      Por favor revisa tu celular para realizar el pago.
                    </p>
                    <button
                      onClick={() => setCheckoutStatus('idle')}
                      className="text-green-800 font-medium underline hover:text-green-900"
                    >
                      Enviar a otro número
                    </button>
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">
                      Finalizar Compra via QR
                    </h3>
                    <form onSubmit={handleCheckout} className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Número de Celular (para recibir el QR)
                        </label>
                        <div className="relative">
                          <PhoneInput
                            value={phone}
                            onChange={setPhone}
                          />
                        </div>
                      </div>
                      
                      <button
                        type="submit"
                        disabled={checkingOut || !phone || cart.items.length === 0}
                        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-[#8B2635] hover:bg-[#7A222F] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {checkingOut ? (
                          <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        ) : (
                          <QrCode className="w-5 h-5 mr-2" />
                        )}
                        {checkingOut ? 'Enviando...' : 'Enviar QR de Pago'}
                      </button>
                    </form>
                    {checkoutStatus === 'error' && (
                      <p className="mt-3 text-sm text-red-600 text-center">
                        Ocurrió un error. Por favor intenta nuevamente.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function PhoneInput({ value, onChange }: { value: string, onChange: (val: string) => void }) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <span className="text-gray-500 sm:text-sm">+591</span>
      </div>
      <input
        type="tel"
        name="phone"
        id="phone"
        className="block w-full pl-12 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-[#8B2635] focus:border-[#8B2635] sm:text-sm"
        placeholder="70000000"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </div>
  );
}
