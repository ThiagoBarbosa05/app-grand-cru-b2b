import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export default function Landing() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Acesso Necessário",
        description: "Faça login para acessar o sistema GRAND CRU B2B.",
        variant: "default",
      });
    }
  }, [isAuthenticated, isLoading, toast]);

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-wine-600 to-wine-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
          className="absolute inset-0"
        ></div>
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <div className="mb-8">
            <i className="fas fa-wine-bottle text-4xl mb-4"></i>
            <h1 className="text-4xl font-bold mb-4">GRAND CRU B2B</h1>
            <p className="text-xl text-white/90">Sistema Profissional de Distribuição de Vinhos</p>
          </div>
          <div className="space-y-4 text-white/80">
            <div className="flex items-center">
              <i className="fas fa-check-circle mr-3"></i>
              <span>Gestão completa de pedidos</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-check-circle mr-3"></i>
              <span>Relatórios detalhados de vendas</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-check-circle mr-3"></i>
              <span>Catálogo premium de vinhos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 lg:px-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="lg:hidden mb-6">
              <i className="fas fa-wine-bottle text-3xl text-wine-600"></i>
              <h1 className="text-2xl font-bold text-gray-900 mt-2">GRAND CRU B2B</h1>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">Acesso ao Sistema</h2>
            <p className="text-gray-600 mt-2">Entre com suas credenciais para continuar</p>
          </div>

          <div className="space-y-6">
            <button 
              onClick={() => window.location.href = '/api/login'}
              className="w-full bg-wine-600 text-white py-3 px-4 rounded-lg hover:bg-wine-700 focus:ring-2 focus:ring-wine-500 focus:ring-offset-2 transition-all font-medium"
            >
              Entrar no Sistema
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600">
              Não tem acesso? <a href="#" className="text-wine-600 hover:text-wine-700 font-medium">Solicite cadastro</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
