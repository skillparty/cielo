<x-public-layout title="Términos y Condiciones">
    <div class="max-w-4xl mx-auto px-4 py-12">
        <div class="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h1 class="text-4xl font-bold text-gray-900 mb-8">Términos y Condiciones de Uso</h1>
            
            <div class="prose prose-lg max-w-none">
                <p class="text-gray-600 mb-6">
                    <strong>Última actualización:</strong> {{ date('d/m/Y') }}
                </p>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">1. Aceptación de los Términos</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Al acceder y utilizar el sitio web de Cielo Carnes, usted acepta cumplir y estar sujeto a los siguientes términos y condiciones de uso. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros servicios.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">2. Uso del Sitio Web</h2>
                    <p class="text-gray-700 leading-relaxed mb-4">
                        Cielo Carnes le otorga una licencia limitada para acceder y hacer uso personal de este sitio. Esta licencia no incluye:
                    </p>
                    <ul class="list-disc list-inside text-gray-700 space-y-2 ml-4">
                        <li>Cualquier descarga o copia de información de cuenta para beneficio de otro comerciante</li>
                        <li>Cualquier uso de minería de datos, robots o métodos similares de recopilación y extracción de datos</li>
                        <li>Cualquier uso del sitio o su contenido que no sea para su uso previsto</li>
                    </ul>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">3. Cuentas de Usuario</h2>
                    <p class="text-gray-700 leading-relaxed mb-4">
                        Para realizar pedidos, debe crear una cuenta proporcionando información precisa y completa. Usted es responsable de:
                    </p>
                    <ul class="list-disc list-inside text-gray-700 space-y-2 ml-4">
                        <li>Mantener la confidencialidad de su contraseña</li>
                        <li>Todas las actividades que ocurran bajo su cuenta</li>
                        <li>Notificar inmediatamente cualquier uso no autorizado de su cuenta</li>
                    </ul>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">4. Productos y Precios</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Nos esforzamos por mostrar con precisión los colores y detalles de nuestros productos. Sin embargo, no podemos garantizar que la visualización de cualquier color en su monitor sea precisa. Nos reservamos el derecho de limitar las cantidades de cualquier producto que ofrecemos y de modificar o descontinuar productos sin previo aviso.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">5. Pedidos y Pagos</h2>
                    <p class="text-gray-700 leading-relaxed mb-4">
                        Al realizar un pedido, usted:
                    </p>
                    <ul class="list-disc list-inside text-gray-700 space-y-2 ml-4">
                        <li>Garantiza que tiene 18 años o más</li>
                        <li>Proporciona información de pago válida y autorizada</li>
                        <li>Acepta pagar todos los cargos aplicables</li>
                        <li>Comprende que los pedidos están sujetos a disponibilidad</li>
                    </ul>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">6. Entrega</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Haremos todos los esfuerzos razonables para cumplir con los plazos de entrega estimados. Sin embargo, no seremos responsables de retrasos causados por circunstancias fuera de nuestro control razonable.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">7. Devoluciones y Reembolsos</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Debido a la naturaleza perecedera de nuestros productos, las devoluciones solo se aceptan en caso de productos defectuosos o errores en el pedido. Contáctenos dentro de las 24 horas posteriores a la recepción para reportar cualquier problema.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">8. Propiedad Intelectual</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Todo el contenido incluido en este sitio, como texto, gráficos, logotipos, imágenes y software, es propiedad de Cielo Carnes y está protegido por leyes de derechos de autor.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">9. Limitación de Responsabilidad</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Cielo Carnes no será responsable de ningún daño directo, indirecto, incidental, consecuente o punitivo que surja del uso o la imposibilidad de usar nuestros servicios.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">10. Modificaciones</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web. Su uso continuo del sitio constituye la aceptación de dichos cambios.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">11. Contacto</h2>
                    <p class="text-gray-700 leading-relaxed">
                        Si tiene preguntas sobre estos Términos y Condiciones, puede contactarnos a través de nuestra 
                        <a href="{{ route('contact.index') }}" class="text-red-600 hover:text-red-700 font-semibold underline">página de contacto</a>.
                    </p>
                </section>
            </div>

            <div class="mt-12 pt-8 border-t border-gray-200">
                <a href="{{ url()->previous() }}" class="inline-flex items-center text-red-600 hover:text-red-700 font-semibold">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                    </svg>
                    Volver
                </a>
            </div>
        </div>
    </div>
</x-public-layout>