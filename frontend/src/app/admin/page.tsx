export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Total Ventas</h3>
          <p className="text-3xl font-bold text-gray-900">Bs 0.00</p>
          <span className="text-sm text-green-600 font-medium">+0% vs mes anterior</span>
        </div>

        {/* Stat Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Pedidos Activos</h3>
          <p className="text-3xl font-bold text-gray-900">0</p>
          <span className="text-sm text-gray-500">0 pendientes de envío</span>
        </div>

        {/* Stat Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Productos</h3>
          <p className="text-3xl font-bold text-gray-900">0</p>
          <span className="text-sm text-red-600">0 con bajo stock</span>
        </div>

        {/* Stat Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Usuarios</h3>
          <p className="text-3xl font-bold text-gray-900">0</p>
          <span className="text-sm text-green-600">+0 nuevos esta semana</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Pedidos Recientes</h3>
          </div>
          <div className="p-6">
            <div className="text-center text-gray-500 py-8">
              No hay pedidos recientes
            </div>
          </div>
        </div>

        {/* Low Stock Products */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Alertas de Stock</h3>
          </div>
          <div className="p-6">
            <div className="text-center text-gray-500 py-8">
              No hay alertas de stock
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
