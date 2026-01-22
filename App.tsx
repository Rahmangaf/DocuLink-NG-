
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import { PrivateRoute } from './components/PrivateRoute';
import { useAppStore } from './store/useAppStore';

const UserLayout = () => {
  const currentView = 'dashboard'; // Placeholder for sidebar highlight logic
  const setView = (v: any) => {}; // Placeholder
  
  return (
    <DashboardLayout userType="user" currentView={currentView} setView={setView}>
       <OutletContextWrapper />
    </DashboardLayout>
  );
};

const AdminLayout = () => {
    return (
      <DashboardLayout userType="admin" currentView="admin-dashboard" setView={() => {}}>
         <OutletContextWrapper />
      </DashboardLayout>
    );
};

// Component to render Outlet inside Layout
import { Outlet } from 'react-router-dom';
const OutletContextWrapper = () => <Outlet />;

function App() {
  const user = useAppStore(state => state.user);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Navbar currentView="landing" setView={() => {}} />
              <LandingPage onGetStarted={() => window.location.href = '/auth'} />
            </>
          } />
          <Route path="/auth" element={<AuthPage />} />

          {/* User Protected Routes */}
          <Route path="/app" element={<PrivateRoute role="user" />}>
            <Route element={<UserLayout />}>
               <Route path="dashboard" element={<UserDashboard />} />
               <Route path="requests" element={<UserRequestsList />} />
               <Route path="requests/:id" element={<UserRequestDetails />} />
               <Route path="completed/:id" element={<RequestCompleted />} />
               <Route path="shipment/:id" element={<ShipmentInstructions />} />
            </Route>
            {/* Wizard outside the main dashboard layout for focus */}
            <Route path="new-request/*" element={<RequestWizard />} />
          </Route>

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<PrivateRoute role="admin" />}>
             <Route element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="requests/:id" element={<AdminRequestDetails />} />
             </Route>
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <AiAssistant />
      </div>
    </BrowserRouter>
  );
}

export default App;
