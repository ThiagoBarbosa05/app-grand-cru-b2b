import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { path: "/", label: "Dashboard", icon: "fas fa-chart-dashboard" },
  { path: "/products", label: "Produtos", icon: "fas fa-wine-glass" },
  { path: "/cart", label: "Carrinho", icon: "fas fa-shopping-cart" },
  { path: "/orders", label: "Pedidos", icon: "fas fa-file-invoice" },
  { path: "/customers", label: "Clientes", icon: "fas fa-users" },
  { path: "/reports", label: "Relatórios", icon: "fas fa-chart-bar" },
  { path: "/settings", label: "Configurações", icon: "fas fa-cog" },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [location, setLocation] = useLocation();
  const { user } = useAuth();

  const handleNavigation = (path: string) => {
    setLocation(path);
    onClose();
  };

  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-40 transform transition-transform duration-300",
      isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
    )}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center px-6 py-4 border-b border-gray-200">
          <i className="fas fa-wine-bottle text-2xl text-wine-600 mr-3"></i>
          <span className="text-xl font-bold text-gray-900">GRAND CRU</span>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={cn(
                "w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                location === item.path
                  ? "text-wine-600 bg-wine-50"
                  : "text-gray-600 hover:text-wine-600 hover:bg-wine-50"
              )}
            >
              <i className={cn(item.icon, "mr-3 w-5")}></i>
              {item.label}
              {item.path === "/cart" && (
                <span className="ml-auto bg-wine-600 text-white text-xs px-2 py-1 rounded-full">
                  0
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center">
            <img 
              src={user?.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"} 
              alt="Perfil do usuário" 
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-gray-900">
                {user?.firstName || user?.email || "Usuário"}
              </p>
              <p className="text-xs text-gray-500">
                {user?.role === "admin" ? "Administrador" : "Usuário"}
              </p>
            </div>
            <button 
              onClick={() => window.location.href = '/api/logout'}
              className="text-gray-400 hover:text-gray-600"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
