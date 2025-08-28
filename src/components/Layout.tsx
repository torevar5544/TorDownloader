import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Shield, Download } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Spooky background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Navigation */}
      {isAuthenticated && (
        <nav className="relative z-10 bg-black/20 backdrop-blur-sm border-b border-orange-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <Download className="w-8 h-8 text-orange-500" />
                  <span className="text-xl font-bold text-white">SpookyDL</span>
                </div>
                <div className="hidden md:flex space-x-6">
                  <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">
                    Downloads
                  </a>
                  {user?.role === 'admin' && (
                    <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors flex items-center space-x-1">
                      <Shield className="w-4 h-4" />
                      <span>Admin</span>
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-gray-300">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user?.username}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-300 hover:text-orange-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Main content */}
      <main className="relative z-10">
        {children}
      </main>
    </div>
  );
};