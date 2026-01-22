import React from 'react';
import { MOCK_REQUESTS } from '../constants';
import { RequestStatus } from '../types';
import { Search, Filter, MoreHorizontal, Bell } from 'lucide-react';

interface AdminDashboardProps {
  onViewDetails: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onViewDetails }) => {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Operations Dashboard</h1>
        <div className="flex items-center gap-4">
           <button className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer">
              <Bell className="h-6 w-6" />
           </button>
           <img className="h-8 w-8 rounded-full bg-gray-300" src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=64&h=64" alt="Admin" />
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-medium">Pending Intake</div>
          <div className="text-4xl font-bold text-gray-900 mt-2">12</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-medium">Processing (Abuja)</div>
          <div className="text-4xl font-bold text-gray-900 mt-2">45</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-medium">Ready for Return</div>
          <div className="text-4xl font-bold text-gray-900 mt-2">8</div>
        </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-medium">Issues / Flagged</div>
          <div className="text-4xl font-bold text-red-100 mt-2 text-red-500">3</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
         <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search ID, Name, or Document..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
            />
         </div>
         <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
            <button className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer">All Requests</button>
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer">New</button>
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer">In Progress</button>
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer">Completed</button>
         </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Request ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Document Type</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date Received</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Location</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
               {[
                 { id: 'DL-24-0892', client: 'Chioma Adebayo', email: 'chioma.a@email.com', doc: 'University Degree', date: 'Oct 24, 2024', loc: 'Ministry of Education', status: 'Processing', statusColor: 'bg-blue-100 text-blue-800' },
                 { id: 'DL-24-0891', client: 'Yusuf Ibrahim', email: 'y.ibrahim@tech.ng', doc: 'Birth Certificate', date: 'Oct 23, 2024', loc: 'Abuja Office (Sorting)', status: 'Received', statusColor: 'bg-gray-100 text-gray-800' },
                 { id: 'DL-24-0888', client: 'Emeka Okonkwo', email: 'emeka.o@lawfirm.com', doc: 'Company Registration', date: 'Oct 22, 2024', loc: 'Ministry of Foreign Affairs', status: 'Submitted', statusColor: 'bg-blue-100 text-blue-800' },
                 { id: 'DL-24-0885', client: 'Sarah Ndidi', email: 'sarah.n@gmail.com', doc: 'Marriage Cert', date: 'Oct 20, 2024', loc: 'Abuja Office (Outbound)', status: 'Ready for Dispatch', statusColor: 'bg-green-100 text-green-800' },
                 { id: 'DL-24-0882', client: 'Tunde Bakare', email: 'tunde.b@logistics.ng', doc: 'Transcripts', date: 'Oct 19, 2024', loc: 'Courier (Incoming)', status: 'Delayed', statusColor: 'bg-red-100 text-red-800' },
               ].map((row) => (
                 <tr 
                    key={row.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => onViewDetails(row.id)}
                 >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.id}</td>
                    <td className="px-6 py-4">
                       <div className="text-sm font-medium text-gray-900">{row.client}</div>
                       <div className="text-xs text-gray-500">{row.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{row.doc}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{row.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{row.loc}</td>
                    <td className="px-6 py-4">
                       <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${row.statusColor}`}>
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