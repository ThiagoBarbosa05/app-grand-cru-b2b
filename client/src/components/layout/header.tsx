import { useLocation } from "wouter";

interface HeaderProps {
  onToggleSidebar: () => void;
}

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/products": "Catálogo de Produtos",
  "/cart": "Carrinho de Compras",
  "/orders": "Gestão de Pedidos",
  "/customers": "Gestão de Clientes",
  "/reports": "Relatórios e Analytics",
  "/settings": "Configurações",
};

export default function Header({ onToggleSidebar }: HeaderProps) {
  const [location] = useLocation();
  const pageTitle = pageTitles[location] || "Dashboard";

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button 
            className="lg:hidden text-gray-600 hover:text-gray-900 mr-4" 
            onClick={onToggleSidebar}
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">{pageTitle}</h1>
        </div>
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Buscar produtos, pedidos..." 
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-transparent"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
          {/* Notifications */}
          <button className="relative text-gray-600 hover:text-gray-900">
            <i className="fas fa-bell text-xl"></i>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
