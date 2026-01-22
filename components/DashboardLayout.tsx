import React from 'react';
import { Sidebar } from './Sidebar';
import { ViewState } from '../types';
import { Menu, Bell } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  userType: 'user' | 'admin';
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, userType, currentView, setView }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:block">
        <Sidebar userType={userType} currentView={currentView} setView={setView} />
      </div>
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3">
           <div className="flex items-center">
             <Menu className="h-6 w-6 text-gray-600 mr-3" />
             <span className="font-bold text-gray-900">DocuLink NG</span>
           </div>
           <div className="h-8 w-8 rounded-full bg-gray-200"></div>
        </div>

        {/* Top Header (Desktop - Minimal) */}
        <div className="hidden md:flex justify-between items-center py-4 px-8 bg-gray-50">
           <h2 className="text-xl font-semibold text-gray-800 capitalize">
             {currentView.replace('-', ' ')}
           </h2>
           <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                 <Bell className="h-5 w-5" />
                 <span className="absolute top-2 right-2.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              {userType === 'admin' && (
                <div className="text-sm text-right">
                   <p className="font-medium text-gray-900">Admin User</p>
                </div>
              )}
           </div>
        </div>

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-12">
           {children}
        </main>
      </div>
    </div>
  );
};