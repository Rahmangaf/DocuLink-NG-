import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { UserDashboard } from './components/UserDashboard';
import { UserRequestsList } from './components/UserRequestsList';
import { RequestWizard } from './components/RequestWizard';
import { AdminDashboard } from './components/AdminDashboard';
import { AiAssistant } from './components/AiAssistant';
import { AuthPage } from './components/AuthPage';
import { ShipmentInstructions } from './components/ShipmentInstructions';
import { UserRequestDetails } from './components/UserRequestDetails';
import { AdminRequestDetails } from './components/AdminRequestDetails';
import { RequestCompleted } from './components/RequestCompleted';
import { DashboardLayout } from './components/DashboardLayout';
import { ViewState } from './types';

function App() {
  const [currentView, setView] = useState<ViewState>('landing');

  // Views that use the Sidebar Layout
  const isUserDashboardView = [
    'dashboard', 'my-requests', 'history', 'support', 'settings',
    'new-request', 'shipment-instructions', 'user-request-details', 'request-completed'
  ].includes(currentView);

  const isAdminDashboardView = [
    'admin-dashboard', 'admin-requests', 'admin-customers', 'admin-logistics', 'admin-liaison', 'admin-request-details'
  ].includes(currentView);

  const renderContent = () => {
    switch (currentView) {
      // Public Views
      case 'landing':
        return <LandingPage onGetStarted={() => setView('login')} />;
      case 'login':
        return <AuthPage view="login" setView={setView} onLogin={() => setView('dashboard')} onSignup={() => setView('signup')} />;
      case 'signup':
        return <AuthPage view="signup" setView={setView} onLogin={() => setView('login')} onSignup={() => setView('dashboard')} />;
      
      // Authenticated User Views
      case 'dashboard':
        return <UserDashboard onNewRequest={() => setView('new-request')} />;
      case 'my-requests':
        return <UserRequestsList onNewRequest={() => setView('new-request')} onViewDetails={(id) => {
             if (id === 'REQ-2024-003' || id === 'DL-8821') setView('request-completed');
             else setView('user-request-details');
        }} />;
      case 'history':
        return <div className="p-12 text-center text-gray-500">History view placeholder</div>;
      case 'support':
        return <div className="p-12 text-center text-gray-500">Support Center placeholder</div>;
      case 'new-request':
        return <RequestWizard onComplete={() => setView('shipment-instructions')} onCancel={() => setView('dashboard')} />;
      case 'shipment-instructions':
        return <ShipmentInstructions onConfirm={() => setView('my-requests')} onLater={() => setView('dashboard')} />;
      case 'user-request-details':
        return <UserRequestDetails onBack={() => setView('my-requests')} />;
      case 'request-completed':
        return <RequestCompleted onBack={() => setView('my-requests')} />;
      
      // Admin Views
      case 'admin-dashboard':
        return <AdminDashboard onViewDetails={() => setView('admin-request-details')} />;
      case 'admin-request-details':
        return <AdminRequestDetails onBack={() => setView('admin-dashboard')} />;
      
      default:
        // Fallback
        if (isAdminDashboardView) return <div className="p-8">Admin Page Placeholder</div>;
        return <LandingPage onGetStarted={() => setView('login')} />;
    }
  };

  // Render Logic
  if (isUserDashboardView || isAdminDashboardView) {
    return (
      <DashboardLayout 
        userType={isAdminDashboardView ? 'admin' : 'user'} 
        currentView={currentView} 
        setView={setView}
      >
        {renderContent()}
        <AiAssistant />
      </DashboardLayout>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar currentView={currentView as any} setView={setView} />
      <main>
        {renderContent()}
      </main>
      <AiAssistant />
    </div>
  );
}

export default App;