import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Settings() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState("profile");

  const settingsSections = [
    { id: "profile", label: "Perfil da Empresa", icon: "fas fa-building" },
    { id: "users", label: "Usuários", icon: "fas fa-users" },
    { id: "payment", label: "Pagamento", icon: "fas fa-credit-card" },
    { id: "notifications", label: "Notificações", icon: "fas fa-bell" },
    { id: "security", label: "Segurança", icon: "fas fa-shield-alt" },
    { id: "integrations", label: "Integrações", icon: "fas fa-plug" },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement profile save functionality
    console.log("Saving profile settings");
  };

  const handleSavePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement payment settings save
    console.log("Saving payment settings");
  };

  const handleUserAction = (action: string, userId?: string) => {
    // TODO: Implement user management actions
    console.log("User action:", action, userId);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Configurações do Sistema</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Navigation */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Seções</CardTitle>
          </CardHeader>
          <CardContent>
            <nav className="space-y-2">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    "w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                    activeSection === section.id
                      ? "text-wine-600 bg-wine-50"
                      : "text-gray-600 hover:text-wine-600 hover:bg-wine-50"
                  )}
                >
                  <i className={cn(section.icon, "mr-3")}></i>
                  {section.label}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Settings Content */}
        <div className="lg:col-span-2">
          {/* Company Profile Settings */}
          {activeSection === "profile" && (
            <Card>
              <CardHeader>
                <CardTitle>Perfil da Empresa</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Empresa</label>
                      <Input
                        defaultValue="GRAND CRU Distribuição"
                        placeholder="Nome da empresa"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">CNPJ</label>
                      <Input
                        defaultValue="12.345.678/0001-90"
                        placeholder="00.000.000/0000-00"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Endereço</label>
                    <Input
                      defaultValue="Rua dos Vinhos, 123"
                      placeholder="Endereço completo"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Cidade</label>
                      <Input
                        defaultValue="São Paulo"
                        placeholder="Cidade"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
                      <Select defaultValue="SP">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SP">São Paulo</SelectItem>
                          <SelectItem value="RJ">Rio de Janeiro</SelectItem>
                          <SelectItem value="MG">Minas Gerais</SelectItem>
                          <SelectItem value="SC">Santa Catarina</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">CEP</label>
                      <Input
                        defaultValue="01234-567"
                        placeholder="00000-000"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                      <Input
                        defaultValue="(11) 99999-9999"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <Input
                        type="email"
                        defaultValue="contato@grandcru.com"
                        placeholder="email@empresa.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Logo da Empresa</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-wine-500 transition-colors cursor-pointer">
                      <i className="fas fa-cloud-upload-alt text-3xl text-gray-400 mb-4"></i>
                      <p className="text-gray-600">Arraste e solte o logo ou clique para selecionar</p>
                      <p className="text-sm text-gray-500 mt-2">PNG, JPG até 5MB</p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit">
                      Salvar Alterações
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* User Management Settings */}
          {activeSection === "users" && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Gerenciamento de Usuários</CardTitle>
                  <Button onClick={() => handleUserAction('create')}>
                    <i className="fas fa-plus mr-2"></i>
                    Novo Usuário
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <img
                        src={user?.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"}
                        alt="Usuário administrador"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="ml-4">
                        <h4 className="font-medium text-gray-900">
                          {user?.firstName || user?.email || "Usuário Atual"}
                        </h4>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                        <Badge className="bg-green-100 text-green-800">
                          {user?.role === "admin" ? "Administrador" : "Usuário"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleUserAction('edit', user?.id)}>
                        <i className="fas fa-edit"></i>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <img
                        src="https://images.unsplash.com/photo-1494790108755-2616b332c58c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
                        alt="Usuária vendedora"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="ml-4">
                        <h4 className="font-medium text-gray-900">Maria Santos</h4>
                        <p className="text-sm text-gray-500">maria@grandcru.com</p>
                        <Badge className="bg-blue-100 text-blue-800">
                          Vendedor
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleUserAction('edit', 'maria')}>
                        <i className="fas fa-edit"></i>
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleUserAction('delete', 'maria')}>
                        <i className="fas fa-trash text-red-500"></i>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment Settings */}
          {activeSection === "payment" && (
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Pagamento</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSavePayment} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Métodos de Pagamento Aceitos</label>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="flex items-center">
                          <Switch defaultChecked />
                          <span className="ml-3">Cartão de Crédito</span>
                        </label>
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="flex items-center">
                          <Switch defaultChecked />
                          <span className="ml-3">Boleto Bancário</span>
                        </label>
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="flex items-center">
                          <Switch defaultChecked />
                          <span className="ml-3">Transferência Bancária</span>
                        </label>
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="flex items-center">
                          <Switch />
                          <span className="ml-3">PIX</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prazo de Pagamento Padrão</label>
                      <Select defaultValue="30">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="vista">À vista</SelectItem>
                          <SelectItem value="30">30 dias</SelectItem>
                          <SelectItem value="60">60 dias</SelectItem>
                          <SelectItem value="90">90 dias</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Desconto à Vista (%)</label>
                      <Input
                        type="number"
                        defaultValue="5"
                        min="0"
                        max="100"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit">
                      Salvar Configurações
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Notifications Settings */}
          {activeSection === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Notificações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Notificações por Email</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Novos Pedidos</p>
                        <p className="text-sm text-gray-500">Receber notificação quando um novo pedido for criado</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Estoque Baixo</p>
                        <p className="text-sm text-gray-500">Alertas quando produtos estiverem com estoque baixo</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Relatórios Semanais</p>
                        <p className="text-sm text-gray-500">Resumo semanal de vendas e performance</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Notificações Push</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Pedidos Urgentes</p>
                        <p className="text-sm text-gray-500">Notificações instantâneas para pedidos prioritários</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Novos Clientes</p>
                        <p className="text-sm text-gray-500">Quando novos clientes se cadastrarem</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security Settings */}
          {activeSection === "security" && (
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Segurança</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Autenticação</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Autenticação de Dois Fatores</p>
                        <p className="text-sm text-gray-500">Adicionar uma camada extra de segurança</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Logout Automático</p>
                        <p className="text-sm text-gray-500">Desconectar automaticamente após inatividade</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Controle de Acesso</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tempo de Sessão (minutos)</label>
                      <Select defaultValue="60">
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 minutos</SelectItem>
                          <SelectItem value="60">1 hora</SelectItem>
                          <SelectItem value="120">2 horas</SelectItem>
                          <SelectItem value="480">8 horas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Log de Atividades</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-2">Últimas atividades de segurança:</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Login realizado</span>
                        <span className="text-gray-500">Hoje, 14:30</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Configurações alteradas</span>
                        <span className="text-gray-500">Ontem, 09:15</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Integrations Settings */}
          {activeSection === "integrations" && (
            <Card>
              <CardHeader>
                <CardTitle>Integrações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Sistemas Externos</h4>
                  <div className="space-y-4">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <i className="fas fa-file-invoice text-blue-600"></i>
                          </div>
                          <div className="ml-4">
                            <h5 className="font-medium">Sistema de Contabilidade</h5>
                            <p className="text-sm text-gray-500">Sincronização de vendas e receitas</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-gray-100 text-gray-800">Não Conectado</Badge>
                          <Button variant="outline" size="sm">Conectar</Button>
                        </div>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <i className="fas fa-truck text-green-600"></i>
                          </div>
                          <div className="ml-4">
                            <h5 className="font-medium">Sistema de Logística</h5>
                            <p className="text-sm text-gray-500">Rastreamento de entregas</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800">Conectado</Badge>
                          <Button variant="outline" size="sm">Configurar</Button>
                        </div>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <i className="fas fa-credit-card text-purple-600"></i>
                          </div>
                          <div className="ml-4">
                            <h5 className="font-medium">Gateway de Pagamento</h5>
                            <p className="text-sm text-gray-500">Processamento de transações</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800">Conectado</Badge>
                          <Button variant="outline" size="sm">Configurar</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">API Keys</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Chave da API</label>
                      <div className="flex">
                        <Input
                          type="password"
                          value="••••••••••••••••••••••••••••••••"
                          readOnly
                          className="rounded-r-none"
                        />
                        <Button variant="outline" className="rounded-l-none border-l-0">
                          <i className="fas fa-copy"></i>
                        </Button>
                      </div>
                    </div>
                    <Button variant="outline">
                      <i className="fas fa-sync mr-2"></i>
                      Regenerar Chave
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
