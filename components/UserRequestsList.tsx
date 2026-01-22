
import React from 'react';
import { MOCK_REQUESTS } from '../constants';
import { Plus, FileText, ChevronRight, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const UserRequestsList: React.FC = () => {
  const navigate = useNavigate();

  const onNewRequest = () => navigate('/app/new-request');
  const onViewDetails = (id: string) => navigate(`/app/requests/${id}`);

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Requests</h1>
        <button 
          onClick={onNewRequest}
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
        >
          <Plus className="h-5 w-5 mr-1" />
          New Request
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-xs font-bold uppercase tracking-wide">Active</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">2</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-xs font-bold uppercase tracking-wide">Completed</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">1</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-xs font-bold uppercase tracking-wide">Pending Action</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">0</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
          <h2 className="text-sm font-semibold text-gray-900">All Requests</h2>
        </div>
        <ul className="divide-y divide-gray-200">
          {MOCK_REQUESTS.map((request) => (
            <li 
              key={request.id} 
              className="hover:bg-gray-50 transition-colors cursor-pointer group"
              onClick={() => onViewDetails(request.id)}
            >
              <div className="px-6 py-5 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <p className="text-base font-bold text-gray-900">{request.documentType}</p>
                      </div>
                      <div className="flex mt-1 text-sm text-gray-500 items-center space-x-3">
                        <span className="font-mono text-xs">{request.id}</span>
                        <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                        <span>{request.destinationCountry}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="hidden md:flex flex-col items-end">
                         <span className={`px-2.5 py-0.5 inline-flex text-xs font-medium rounded-full mb-1
                          ${request.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                          {request.status}
                        </span>
                        <div className="flex items-center text-xs text-gray-500">
                             <Clock className="h-3 w-3 mr-1" />
                             Est: {new Date(request.timeline.estimatedCompletionDate).toLocaleDateString()}
                        </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-gray-500 transition-colors" />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
