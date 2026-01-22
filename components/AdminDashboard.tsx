
import React from 'react';
import { Search, MoreHorizontal, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const requests = useAppStore(state => state.requests);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Operations Dashboard</h1>
        <div className="flex items-center gap-4">
           <button className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer">
              <Bell className="h-6 w-6" />
           </button>
           <div className="h-8 w-8 rounded-full bg-gray-300"></div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-medium">Total Requests</div>
          <div className="text-4xl font-bold text-gray-900 mt-2">{requests.length}</div>
        </div>
        {/* Add more metrics based on filters of 'requests' later */}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Request ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Document Type</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
               {requests.length === 0 ? (
                 <tr><td colSpan={6} className="px-6 py-4 text-center text-gray-500">No requests found.</td></tr>
               ) : requests.map((row) => (
                 <tr 
                    key={row.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => navigate(`/admin/requests/${row.id}`)}
                 >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.id}</td>
                    <td className="px-6 py-4">
                       <div className="text-sm font-medium text-gray-900">{row.clientName}</div>
                       <div className="text-xs text-gray-500">{row.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{row.documentType}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{new Date(row.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                       <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                          {row.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium text-gray-400">
                       <MoreHorizontal className="h-5 w-5 ml-auto" />
                    </td>
                 </tr>
               ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};
