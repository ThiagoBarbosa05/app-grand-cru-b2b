import { Menu, Bell, User } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm flex items-center justify-between p-4 lg:justify-end">
      <button onClick={onToggleSidebar} className="lg:hidden">
        <Menu />
      </button>
      <div className="flex items-center space-x-4">
        <Bell />
        <User />
      </div>
    </header>
  );
}