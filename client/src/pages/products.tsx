import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import NewProductModal from "@/components/NewProductModal";

export default function Products() {
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    region: "all",
    minPrice: "",
    maxPrice: "",
    inStock: true,
  });

  const { data: products, isLoading } = useQuery({
    queryKey: ["/api/products", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.type && filters.type !== 'all') params.append('type', filters.type);
      if (filters.region && filters.region !== 'all') params.append('region', filters.region);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.inStock !== undefined) params.append('inStock', filters.inStock.toString());
      
      const response = await fetch(`/api/products?${params.toString()}`, {
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error(`${response.status}: ${await response.text()}`);
      }
      
      return response.json();
    },
  });

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleAddToCart = (productId: string) => {
    // TODO: Implement add to cart functionality
    console.log("Add to cart:", productId);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-80" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Catálogo de Produtos</h2>
        <NewProductModal>
          <Button>
            <i className="fas fa-plus mr-2"></i>
            Novo Produto
          </Button>
        </NewProductModal>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
      {/* Filters Sidebar */}
      <Card className="lg:w-80 h-fit">
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Buscar Produto</label>
            <Input
              placeholder="Nome do vinho..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
            />
          </div>

          {/* Wine Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Vinho</label>
            <Select value={filters.type} onValueChange={(value) => handleFilterChange("type", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Todos os tipos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tipos</SelectItem>
                <SelectItem value="tinto">Tinto</SelectItem>
                <SelectItem value="branco">Branco</SelectItem>
                <SelectItem value="rose">Rosé</SelectItem>
                <SelectItem value="espumante">Espumante</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Faixa de Preço</label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Mín"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange("minPrice", e.target.value)}
              />
              <Input
                type="number"
                placeholder="Máx"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
              />
            </div>
          </div>

          {/* Region */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Região</label>
            <Select value={filters.region} onValueChange={(value) => handleFilterChange("region", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Todas as regiões" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as regiões</SelectItem>
                <SelectItem value="Bordeaux">Bordeaux</SelectItem>
                <SelectItem value="Borgonha">Borgonha</SelectItem>
                <SelectItem value="Champagne">Champagne</SelectItem>
                <SelectItem value="Toscana">Toscana</SelectItem>
                <SelectItem value="Vale do Douro">Vale do Douro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="w-full">
            Aplicar Filtros
          </Button>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Catálogo de Vinhos</h2>
            <p className="text-gray-600 mt-1">{products?.length || 0} produtos encontrados</p>
          </div>
          <div className="flex items-center space-x-4">
            <Select defaultValue="relevance">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Ordenar por relevância</SelectItem>
                <SelectItem value="price-asc">Menor preço</SelectItem>
                <SelectItem value="price-desc">Maior preço</SelectItem>
                <SelectItem value="name">Nome A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        {products?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product: any) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge 
                    className={`absolute top-2 right-2 ${
                      product.stockQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {product.stockQuantity > 0 ? 'Em estoque' : 'Sem estoque'}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-lg">{product.name}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    {product.region} • {product.type}
                  </p>
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm ml-2">(4.9) • {product.stockQuantity} disponíveis</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">
                        {new Intl.NumberFormat('pt-BR', { 
                          style: 'currency', 
                          currency: 'BRL' 
                        }).format(Number(product.price))}
                      </span>
                      <span className="text-gray-500 text-sm ml-2">/garrafa</span>
                    </div>
                    <Button 
                      onClick={() => handleAddToCart(product.id)}
                      disabled={product.stockQuantity === 0}
                    >
                      <i className="fas fa-plus mr-2"></i>
                      Adicionar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <i className="fas fa-wine-glass text-4xl text-gray-400 mb-4"></i>
            <p className="text-gray-500">Nenhum produto encontrado com os filtros aplicados</p>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
