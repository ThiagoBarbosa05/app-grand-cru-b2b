import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: topProducts, isLoading: productsLoading } = useQuery({
    queryKey: ["/api/dashboard/top-products"],
  });

  const { data: recentOrders, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/dashboard/recent-orders"],
  });

  if (metricsLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Vendas do Mês</p>
                <p className="text-3xl font-bold text-gray-900">
                  {new Intl.NumberFormat('pt-BR', { 
                    style: 'currency', 
                    currency: 'BRL' 
                  }).format((metrics as any)?.monthlySales || 0)}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  <i className="fas fa-arrow-up mr-1"></i>
                  +12.5% vs mês anterior
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <i className="fas fa-chart-line text-green-600 text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pedidos Pendentes</p>
                <p className="text-3xl font-bold text-gray-900">{(metrics as any)?.pendingOrders || 0}</p>
                <p className="text-sm text-amber-600 mt-1">
                  <i className="fas fa-clock mr-1"></i>
                  Requer atenção
                </p>
              </div>
              <div className="bg-amber-100 p-3 rounded-full">
                <i className="fas fa-hourglass-half text-amber-600 text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Clientes Ativos</p>
                <p className="text-3xl font-bold text-gray-900">{(metrics as any)?.activeClients || 0}</p>
                <p className="text-sm text-blue-600 mt-1">
                  <i className="fas fa-user-plus mr-1"></i>
                  Base crescendo
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <i className="fas fa-users text-blue-600 text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Produtos em Estoque</p>
                <p className="text-3xl font-bold text-gray-900">{(metrics as any)?.stockItems || 0}</p>
                <p className="text-sm text-red-600 mt-1">
                  <i className="fas fa-exclamation-triangle mr-1"></i>
                  Monitorar níveis
                </p>
              </div>
              <div className="bg-wine-100 p-3 rounded-full">
                <i className="fas fa-boxes text-wine-600 text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Sales Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Vendas dos Últimos 12 Meses</CardTitle>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option>2024</option>
                <option>2023</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-r from-wine-50 to-purple-50 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <i className="fas fa-chart-area text-4xl mb-4"></i>
                <p>Gráfico de Vendas</p>
                <p className="text-sm">Dados carregados do sistema</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Produtos Mais Vendidos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {productsLoading ? (
                [...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-16" />
                ))
              ) : (topProducts as any)?.length > 0 ? (
                (topProducts as any).map((product: any) => (
                  <div key={product.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                        alt={product.name} 
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="ml-3">
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.type} • {product.region}</p>
                      </div>
                    </div>
                    <span className="text-green-600 font-semibold">
                      {new Intl.NumberFormat('pt-BR', { 
                        style: 'currency', 
                        currency: 'BRL' 
                      }).format(Number(product.price))}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center">Nenhum produto encontrado</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Pedidos Recentes</CardTitle>
            <a href="/orders" className="text-wine-600 hover:text-wine-700 text-sm font-medium">
              Ver todos
            </a>
          </div>
        </CardHeader>
        <CardContent>
          {ordersLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-16" />
              ))}
            </div>
          ) : (recentOrders as any)?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pedido</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {(recentOrders as any).map((order: any) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium text-gray-900">{order.orderNumber}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-gray-900">{order.customer?.name}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {new Date(order.orderDate).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-semibold text-gray-900">
                          {new Intl.NumberFormat('pt-BR', { 
                            style: 'currency', 
                            currency: 'BRL' 
                          }).format(Number(order.totalAmount))}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'transit' ? 'bg-amber-100 text-amber-800' :
                          order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status === 'delivered' ? 'Entregue' :
                           order.status === 'transit' ? 'Em Trânsito' :
                           order.status === 'confirmed' ? 'Confirmado' :
                           'Pendente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">Nenhum pedido encontrado</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
