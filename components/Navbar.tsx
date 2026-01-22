import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, LogOut, FileText } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const isAdmin = (currentView as string).startsWith('admin');

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => setView('landing')}>
            <div className="bg-gray-900 text-white p-1.5 rounded-lg mr-2">
              <FileText className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">DocuLink NG</span>
          </div>
          
          {/* Center Links - Only visible on landing */}
          {currentView === 'landing' && (
            <div className="hidden md:flex space-x-8">
              <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900 cursor-pointer">How It Works</a>
              <a href="#requirements" className="text-sm font-medium text-gray-600 hover:text-gray-900 cursor-pointer">Requirements</a>
              <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 cursor-pointer">Pricing</a>
              <a href="#faqs" className="text-sm font-medium text-gray-600 hover:text-gray-900 cursor-pointer">FAQs</a>
            </div>
          )}

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {currentView === 'landing' ? (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setView('dashboard')}
                  className="text-gray-900 hover:text-gray-700 font-medium text-sm cursor-pointer"
                >
                  Log in
                </button>
                <button 
                  onClick={() => setView('new-request')}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setView(isAdmin ? 'admin-dashboard' : 'dashboard')}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    (currentView === 'dashboard' || currentView === 'admin-dashboard') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4 mr-2" />
                  {isAdmin ? 'Admin Hub' : 'Dashboard'}
                </button>
                <button 
                  onClick={() => setView('landing')}
                  className="text-gray-500 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center cursor-pointer"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};