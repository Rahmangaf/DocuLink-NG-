
import React from 'react';
import { Plus, FileText } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useNavigate } from 'react-router-dom';

export const UserDashboard: React.FC = () => {
  const requests = useAppStore(state => state.requests);
  const user = useAppStore(state => state.user);
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name || 'User'}</h1>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Securely manage your document authentication and legalization in Abuja from anywhere. We handle the process at the Ministry of Foreign Affairs, Education, and Embassies.
          </p>
      </div>

      {requests.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center text-center min-h-[300px]">
              <div className="relative w-20 h-20 mb-6">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-sm border border-gray-100">
                    <div className="bg-gray-100 rounded-full p-1">
                      <Plus className="h-4 w-4 text-gray-500" />
                    </div>
                </div>
              </div>
              
              <h2 className="text-xl font-bold text-gray-900 mb-2">No active requests</h2>
              <p className="text-gray-500 max-w-md mb-8 leading-relaxed">
                You haven't submitted any documents for legalization yet. Start a new request to see requirements, costs, and timelines.
              </p>
              <button 
                onClick={() => navigate('/app/new-request')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 shadow-sm flex items-center cursor-pointer"
              >
                <Plus className="h-5 w-5 mr-2" />
                New Legalization Request
              </button>
          </div>
      ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Active Requests</h2>
              <div className="space-y-4">
                  {requests.map(req => (
                      <div key={req.id} onClick={() => navigate(`/app/requests/${req.id}`)} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex items-center gap-4">
                               <div className="bg-blue-50 p-2 rounded-lg"><FileText className="h-6 w-6 text-blue-600"/></div>
                               <div>
                                   <p className="font-bold text-gray-900">{req.documentType}</p>
                                   <p className="text-xs text-gray-500">{req.id} • {req.destinationCountry}</p>
                               </div>
                          </div>
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">{req.status}</span>
                      </div>
                  ))}
                  <button 
                     onClick={() => navigate('/app/new-request')}
                     className="w-full py-3 border border-dashed border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50 hover:border-gray-400 flex items-center justify-center cursor-pointer"
                  >
                     <Plus className="h-4 w-4 mr-2" /> New Request
                  </button>
              </div>
          </div>
      )}

      <div className="mt-12">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-6">How DocuLink NG Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <span className="bg-blue-50 text-blue-700 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm mb-4">1</span>
                <h4 className="font-bold text-gray-900 mb-2">Submit Request</h4>
                <p className="text-sm text-gray-600">Tell us what documents you have and where they need to go. We'll provide a clear checklist and cost.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <span className="bg-blue-50 text-blue-700 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm mb-4">2</span>
                <h4 className="font-bold text-gray-900 mb-2">Send or Drop-off</h4>
                <p className="text-sm text-gray-600">Send your physical documents via our trusted courier partners or drop them off at our Lagos/Abuja hubs.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <span className="bg-blue-50 text-blue-700 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm mb-4">3</span>
                <h4 className="font-bold text-gray-900 mb-2">Track & Receive</h4>
                <p className="text-sm text-gray-600">Watch your document move through government offices in real-time. We return it securely once done.</p>
            </div>
          </div>
      </div>
    </div>
  );
};
