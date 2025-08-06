import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState("12");
  const [reportType, setReportType] = useState("sales");
  const [exportFormat, setExportFormat] = useState("xlsx");

  const { data: salesData, isLoading: salesLoading } = useQuery({
    queryKey: ["/api/dashboard/sales-data", selectedPeriod],
    queryFn: async () => {
      const response = await fetch(`/api/dashboard/sales-data?months=${selectedPeriod}`, {
        credentials: 'include'
      });
      if (!response.ok) {
        throw new Error(`${response.status}: ${await response.text()}`);
      }
      return response.json();
    },
  });

  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: topProducts, isLoading: productsLoading } = useQuery({
    queryKey: ["/api/dashboard/top-products"],
    queryFn: async () => {
      const response = await fetch('/api/dashboard/top-products?limit=5', {
        credentials: 'include'
      });
      if (!response.ok) {
        throw new Error(`${response.status}: ${await response.text()}`);
      }
      return response.json();
    },
  });

  const handleExportReport = () => {
    // TODO: Implement report export functionality
    console.log("Exporting report:", { reportType, exportFormat, selectedPeriod });
  };

  const handleQuickReport = (type: string) => {
    // TODO: Implement quick report generation
    console.log("Generating quick report:", type);
  };

  if (metricsLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Relatórios e Analytics</h2>

      {/* Report Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sales Report */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Relatório de Vendas</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => handleQuickReport('sales')}>
                <i className="fas fa-download"></i>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Vendas Hoje</span>
                <span className="font-semibold">
                  {new Intl.NumberFormat('pt-BR', { 
                    style: 'currency', 
                    currency: 'BRL' 
                  }).format(((metrics as any)?.monthlySales || 0) / 30)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Vendas Esta Semana</span>
                <span className="font-semibold">
                  {new Intl.NumberFormat('pt-BR', { 
                    style: 'currency', 
                    currency: 'BRL' 
                  }).format(((metrics as any)?.monthlySales || 0) / 4)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Vendas Este Mês</span>
                <span className="font-semibold">
                  {new Intl.NumberFormat('pt-BR', { 
                    style: 'currency', 
                    currency: 'BRL' 
                  }).format((metrics as any)?.monthlySales || 0)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Meta Mensal</span>
                <span className="font-semibold text-green-600">89% atingida</span>
              </div>
            </div>
            <div className="mt-6">
              <div className="bg-gray-200 rounded-full h-2">
                <div className="bg-wine-600 h-2 rounded-full" style={{ width: "89%" }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Performance */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Performance de Produtos</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => handleQuickReport('products')}>
                <i className="fas fa-download"></i>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Produtos Ativos</span>
                <span className="font-semibold">{(metrics as any)?.stockItems || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Mais Vendido</span>
                <span className="font-semibold">
                  {(topProducts as any)?.[0]?.name || "Carregando..."}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Categoria Top</span>
                <span className="font-semibold">Vinhos Tintos</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Margem Média</span>
                <span className="font-semibold text-green-600">32.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Comparison */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Comparativo Mensal</CardTitle>
              <div className="flex space-x-2">
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12">Últimos 12 meses</SelectItem>
                    <SelectItem value="6">Últimos 6 meses</SelectItem>
                    <SelectItem value="3">Últimos 3 meses</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="sm" onClick={() => handleQuickReport('monthly')}>
                  <i className="fas fa-download"></i>
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {salesLoading ? (
              <Skeleton className="h-64" />
            ) : (
              <div className="h-64 bg-gradient-to-r from-wine-50 to-purple-50 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <i className="fas fa-chart-line text-4xl mb-4"></i>
                  <p>Gráfico de Comparativo Mensal</p>
                  <p className="text-sm">
                    {salesData?.length ? 
                      `${salesData.length} meses de dados disponíveis` : 
                      "Dados carregados do sistema"
                    }
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Relatórios Rápidos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-between"
                onClick={() => handleQuickReport('customers')}
              >
                <span>Vendas por Cliente</span>
                <i className="fas fa-download text-gray-400"></i>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-between"
                onClick={() => handleQuickReport('top-products')}
              >
                <span>Produtos Mais Vendidos</span>
                <i className="fas fa-download text-gray-400"></i>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-between"
                onClick={() => handleQuickReport('inventory')}
              >
                <span>Relatório de Estoque</span>
                <i className="fas fa-download text-gray-400"></i>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-between"
                onClick={() => handleQuickReport('financial')}
              >
                <span>Análise Financeira</span>
                <i className="fas fa-download text-gray-400"></i>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-between"
                onClick={() => handleQuickReport('commissions')}
              >
                <span>Comissões de Vendas</span>
                <i className="fas fa-download text-gray-400"></i>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export Options */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Exportar Dados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Período</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">Últimos 30 dias</SelectItem>
                  <SelectItem value="90">Últimos 90 dias</SelectItem>
                  <SelectItem value="365">Último ano</SelectItem>
                  <SelectItem value="custom">Período personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Relatório</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sales">Vendas Completo</SelectItem>
                  <SelectItem value="products">Produtos</SelectItem>
                  <SelectItem value="customers">Clientes</SelectItem>
                  <SelectItem value="orders">Pedidos</SelectItem>
                  <SelectItem value="financial">Financeiro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Formato</label>
              <Select value={exportFormat} onValueChange={setExportFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
                  <SelectItem value="csv">CSV (.csv)</SelectItem>
                  <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-6">
            <Button onClick={handleExportReport}>
              <i className="fas fa-download mr-2"></i>
              Gerar e Baixar Relatório
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
