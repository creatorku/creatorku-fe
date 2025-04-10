
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Youtube, 
  Instagram, 
  FileText, 
  Settings, 
  User, 
  Menu, 
  X, 
  LogOut 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  userName?: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  userName = "User" 
}) => {
  const location = useLocation();
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const navItems = [
    { name: 'Overview', path: '/dashboard/overview', icon: LayoutDashboard },
    { name: 'YouTube Analytics', path: '/dashboard/youtube', icon: Youtube },
    { name: 'Instagram Analytics', path: '/dashboard/instagram', icon: Instagram },
    { name: 'Digital Portfolio', path: '/dashboard/digital-portfolio', icon: FileText },
    { name: 'Profile', path: '/dashboard/profile', icon: User },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside 
        className={`
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          ${isMobile ? 'absolute inset-y-0 left-0 z-50' : 'relative'} 
          w-64 bg-white border-r border-gray-200 transition-transform duration-200 ease-in-out
        `}
      >
        {/* Logo and close button */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/lovable-uploads/fd65b7d4-40db-42e5-8efc-2465cb021b55.png" 
              alt="Creatorku Logo" 
              className="w-8 h-8"
            />
            <span className="text-lg font-bold text-brand-orange">Creatorku</span>
          </Link>
          {isMobile && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleSidebar}
              className="md:hidden"
            >
              <X size={20} />
            </Button>
          )}
        </div>

        {/* User profile */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="/placeholder.svg" alt={userName} />
              <AvatarFallback className="bg-brand-purple text-white">
                {userName.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
              <p className="font-medium text-gray-900 truncate">{userName}</p>
              <p className="text-xs text-gray-500 truncate">@{userName.toLowerCase().replace(/\s+/g, '')}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link 
                key={item.name} 
                to={item.path}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-md transition-colors
                  ${isActive 
                    ? 'bg-brand-orange/10 text-brand-orange' 
                    : 'text-gray-600 hover:bg-gray-100'
                  }
                `}
                onClick={isMobile ? toggleSidebar : undefined}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
          <Link to="/logout">
            <Button 
              variant="ghost" 
              className="flex w-full items-center justify-start gap-3 text-gray-600 hover:text-red-500"
            >
              <LogOut size={20} />
              <span>Sign Out</span>
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleSidebar}
            className={isMobile ? "mr-4" : "mr-4 md:hidden"}
          >
            <Menu size={20} />
          </Button>
          <h1 className="text-xl font-semibold text-gray-800">
            {navItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
          </h1>
        </header>

        {/* Content area */}
        <main className="flex-1 overflow-auto p-4 md:p-6 bg-gray-50">
          {children}
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleSidebar}
        />
      )}
    </div>
  );
};

export default DashboardLayout;
