
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { RequestStatus } from '../types';
import { ArrowLeft, ExternalLink, Printer, Building2, FileText } from 'lucide-react';

export const AdminRequestDetails: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const request = useAppStore(state => state.requests.find(r => r.id === id));
    const updateStatus = useAppStore(state => state.updateRequestStatus);
    const [statusNote, setStatusNote] = useState('');
    const [selectedStatus, setSelectedStatus] = useState<RequestStatus | ''>('');

    if (!request) return <div>Request not found</div>;

    const handleUpdate = () => {
        if (selectedStatus) {
            updateStatus(request.id, selectedStatus, statusNote);
            setStatusNote('');
            setSelectedStatus('');
        }
    };

    return (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Top Bar */}
            <div className="flex justify-between items-start mb-6">
                <div>
                   <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <button onClick={() => navigate('/admin/dashboard')} className="hover:text-gray-900 cursor-pointer">Requests</button>
                      <span>/</span>
                      <span>{request.id}</span>
                   </div>
                   <h1 className="text-2xl font-bold text-gray-900">Request Details</h1>
                </div>
                <div className="flex gap-3">
                   <button className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer">
                      <Printer className="h-4 w-4" /> Print Label
                   </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left Column (Details) */}
                <div className="lg:col-span-2 space-y-6">
                   {/* Header Card */}
                   <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <div className="flex justify-between items-start mb-6">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                            <div>
                               <h3 className="text-lg font-bold text-gray-900">{request.clientName}</h3>
                               <p className="text-sm text-gray-500">{request.email}</p>
                            </div>
                         </div>
                         <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">{request.status}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-y-6 gap-x-12 mt-8">
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Document Type</span>
                            <span className="text-sm font-medium text-gray-900">{request.documentType}</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Request ID</span>
                            <span className="text-sm font-medium text-gray-900">{request.id}</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Destination Service</span>
                            <span className="text-sm font-medium text-gray-900">{request.destinationCountry}</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Submission Date</span>
                            <span className="text-sm font-medium text-gray-900">{new Date(request.createdAt).toLocaleDateString()}</span>
                         </div>
                         {request.courier.inboundTracking && (
                             <div>
                                <span className="text-xs text-gray-500 block mb-1">Inbound Courier</span>
                                <div className="flex items-center gap-1">
                                   <span className="text-sm font-medium text-gray-900">{request.courier.inboundTracking}</span>
                                </div>
                             </div>
                         )}
                      </div>
                   </div>

                   {/* Activity Log */}
                   <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-6">Activity Log</h3>
                      
                      <div className="space-y-8 relative pl-2">
                         <div className="absolute top-2 left-[15px] bottom-2 w-0.5 bg-gray-200"></div>

                         {request.statusHistory.map((history, idx) => (
                             <div key={idx} className="relative pl-10">
                                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center z-10">
                                   <FileText className="h-4 w-4" />
                                </div>
                                <h5 className="text-sm font-bold text-gray-900">{history.status}</h5>
                                {history.note && <p className="text-sm text-gray-500 mt-0.5">{history.note}</p>}
                                <span className="text-xs text-gray-400 mt-1 block">{new Date(history.timestamp).toLocaleString()}</span>
                             </div>
                         ))}
                      </div>
                   </div>
                </div>

                {/* Right Column (Actions) */}
                <div className="space-y-6">
                   
                   {/* Update Status Card */}
                   <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Update Status</h3>

                      <div className="bg-blue-50 text-blue-800 text-sm p-3 rounded-lg mb-4 flex items-center gap-2">
                         Current: {request.status}
                      </div>

                      <div className="space-y-4">
                         <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">New Status</label>
                            <select 
                                className="w-full border-gray-300 rounded-lg text-sm p-2.5 bg-gray-50 cursor-pointer"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value as RequestStatus)}
                            >
                               <option value="">Select new status...</option>
                               {Object.values(RequestStatus).map(s => (
                                   <option key={s} value={s}>{s}</option>
                               ))}
                            </select>
                         </div>
                         <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Internal Note (Optional)</label>
                            <textarea 
                                className="w-full border-gray-300 rounded-lg text-sm p-2.5 bg-gray-50 h-24 resize-none"
                                value={statusNote}
                                onChange={(e) => setStatusNote(e.target.value)}
                            ></textarea>
                         </div>
                         <button 
                            onClick={handleUpdate}
                            disabled={!selectedStatus}
                            className="w-full bg-blue-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-blue-700 cursor-pointer disabled:opacity-50"
                         >
                             Update Status
                         </button>
                      </div>
                   </div>
                </div>
            </div>
        </div>
    );
}
