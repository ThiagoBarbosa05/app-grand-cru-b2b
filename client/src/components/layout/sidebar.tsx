import { NavLink } from 'react-router-dom';
import { Home, ShoppingCart, Package, Users, BarChart, Settings, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { to: '/', icon: <Home />, label: 'Dashboard' },
  { to: '/products', icon: <Package />, label: 'Products' },
  { to: '/orders', icon: <ShoppingCart />, label: 'Orders' },
  { to: '/customers', icon: <Users />, label: 'Customers' },
  { to: '/reports', icon: <BarChart />, label: 'Reports' },
  { to: '/settings', icon: <Settings />, label: 'Settings' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside className={`fixed inset-y-0 left-0 bg-white shadow-md w-64 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out z-40`}>
      <div className="p-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Logo</h2>
        <button onClick={onClose} className="lg:hidden">
          <X />
        </button>
      </div>
      <nav className="mt-8">
        <ul>
          {links.map(link => (
            <li key={link.to}>
              <NavLink 
                to={link.to} 
                className={({ isActive }) => `flex items-center p-4 text-lg ${isActive ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
                onClick={onClose}
              >
                {link.icon}
                <span className="ml-4">{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}