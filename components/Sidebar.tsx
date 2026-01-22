import React from 'react';
import { ViewState } from '../types';
import { 
  LayoutDashboard, 
  FileText, 
  History, 
  LifeBuoy, 
  Settings, 
  LogOut, 
  Truck, 
  Users, 
  Building2,
  Briefcase
} from 'lucide-react';

interface SidebarProps {
  userType: 'user' | 'admin';
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ userType, currentView, setView }) => {
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => setView(view)}
      className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg mb-1 transition-colors cursor-pointer ${
        currentView === view 
          ? 'bg-blue-50 text-blue-700' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      <Icon className={`h-5 w-5 mr-3 ${currentView === view ? 'text-blue-600' : 'text-gray-400'}`} />
      {label}
    </button>
  );

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-50">
        <div className="bg-gray-900 text-white p-1.5 rounded-lg mr-2">
           <FileText className="h-4 w-4" />
        </div>
        <span className="text-lg font-bold text-gray-900 tracking-tight">DocuLink NG</span>
      </div>

      <div className="flex-1 flex flex-col justify-between p-4 overflow-y-auto">
        <div className="space-y-1">
          {userType === 'user' ? (
            <>
              <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
              <NavItem view="my-requests" icon={Briefcase} label="My Requests" />
              <NavItem view="history" icon={History} label="History" />
              <NavItem view="support" icon={LifeBuoy} label="Help & Support" />
            </>
          ) : (
            <>
              <div className="px-3 mb-2 mt-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Overview</div>
              <NavItem view="admin-dashboard" icon={LayoutDashboard} label="Dashboard" />
              <NavItem view="admin-requests" icon={FileText} label="All Requests" />
              <NavItem view="admin-customers" icon={Users} label="Customers" />
              
              <div className="px-3 mb-2 mt-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Operations</div>
              <NavItem view="admin-logistics" icon={Truck} label="Logistics & Courier" />
              <NavItem view="admin-liaison" icon={Building2} label="Govt. Liaison" />
            </>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100">
           {userType === 'user' ? (
             <div className="flex items-center px-3 py-3">
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=40&h=40" 
                  alt="Chinedu" 
                  className="h-9 w-9 rounded-full object-cover border border-gray-200"
                />
                <div className="ml-3">
                   <p className="text-sm font-medium text-gray-900">Chinedu Okeke</p>
                   <p className="text-xs text-gray-500">Basic Plan</p>
                </div>
             </div>
           ) : (
              <NavItem view="settings" icon={Settings} label="Settings" />
           )}
           
           <button 
             onClick={() => setView('landing')}
             className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-500 rounded-lg hover:text-red-600 hover:bg-red-50 transition-colors mt-1 cursor-pointer"
           >
             <LogOut className="h-5 w-5 mr-3" />
             Sign Out
           </button>
        </div>
      </div>
    </div>
  );
};