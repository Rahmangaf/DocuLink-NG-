import React from 'react';
import { ArrowLeft, ExternalLink, Printer, MoreVertical, MessageSquare, FileText, AlertTriangle, Building2 } from 'lucide-react';

interface AdminRequestDetailsProps {
    onBack: () => void;
}

export const AdminRequestDetails: React.FC<AdminRequestDetailsProps> = ({ onBack }) => {
    return (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Top Bar */}
            <div className="flex justify-between items-start mb-6">
                <div>
                   <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <button onClick={onBack} className="hover:text-gray-900 cursor-pointer">Requests</button>
                      <span>/</span>
                      <span>#DL-2024-892</span>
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
                            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="User" className="w-12 h-12 rounded-full object-cover" />
                            <div>
                               <h3 className="text-lg font-bold text-gray-900">Chinedu Okeke</h3>
                               <p className="text-sm text-gray-500">+234 803 123 4567 • chinedu.o@email.com</p>
                            </div>
                         </div>
                         <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">In Progress</span>
                      </div>

                      <button className="w-full bg-gray-50 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm font-medium hover:bg-gray-100 cursor-pointer">
                         View Profile
                      </button>

                      <div className="grid grid-cols-2 gap-y-6 gap-x-12 mt-8">
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Document Type</span>
                            <span className="text-sm font-medium text-gray-900">University Transcript & WAEC</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Request ID</span>
                            <span className="text-sm font-medium text-gray-900">#DL-2024-892</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Origin</span>
                            <span className="text-sm font-medium text-gray-900">Lagos, Nigeria</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Destination Service</span>
                            <span className="text-sm font-medium text-gray-900">Ministry of Education (Abuja)</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Submission Date</span>
                            <span className="text-sm font-medium text-gray-900">Oct 12, 2024</span>
                         </div>
                         <div>
                            <span className="text-xs text-gray-500 block mb-1">Inbound Courier</span>
                            <div className="flex items-center gap-1">
                               <span className="text-sm font-medium text-gray-900">FedEx #77219022</span>
                               <ExternalLink className="h-3 w-3 text-blue-600 cursor-pointer" />
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Activity Log */}
                   <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-6">Activity Log</h3>
                      
                      <div className="space-y-8 relative pl-2">
                         <div className="absolute top-2 left-[15px] bottom-2 w-0.5 bg-gray-200"></div>

                         <div className="relative pl-10">
                            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center z-10">
                               <Building2 className="h-4 w-4" />
                            </div>
                            <h5 className="text-sm font-bold text-gray-900">Submitted to Ministry of Education</h5>
                            <p className="text-sm text-gray-500 mt-0.5">Physical submission completed by Agent Tunde.</p>
                            <span className="text-xs text-gray-400 mt-1 block">Today, 10:42 AM</span>
                         </div>

                         <div className="relative pl-10">
                            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center z-10">
                               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <h5 className="text-sm font-bold text-gray-900">Package Received in Abuja</h5>
                            <p className="text-sm text-gray-500 mt-0.5">Document verified and intact.</p>
                            <span className="text-xs text-gray-400 mt-1 block">Oct 14, 2024, 09:15 AM</span>
                         </div>

                         <div className="relative pl-10">
                            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center z-10">
                               <FileText className="h-4 w-4" />
                            </div>
                            <h5 className="text-sm font-bold text-gray-900">Request Created</h5>
                            <span className="text-xs text-gray-400 mt-1 block">Oct 12, 2024, 04:30 PM</span>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Right Column (Actions) */}
                <div className="space-y-6">
                   
                   {/* Update Status Card */}
                   <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <div className="flex justify-between items-center mb-4">
                         <h3 className="text-lg font-bold text-gray-900">Update Status</h3>
                         <button className="text-gray-400 cursor-pointer"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg></button>
                      </div>

                      <div className="bg-blue-50 text-blue-800 text-sm p-3 rounded-lg mb-4 flex items-center gap-2">
                         <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                         Submitted to Ministry of Education
                      </div>

                      <div className="space-y-4">
                         <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">New Status</label>
                            <select className="w-full border-gray-300 rounded-lg text-sm p-2.5 bg-gray-50 cursor-pointer">
                               <option>Select new status...</option>
                               <option>Processing at Ministry</option>
                               <option>Ready for Collection</option>
                               <option>Picked Up</option>
                            </select>
                         </div>
                         <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Internal Note (Optional)</label>
                            <textarea className="w-full border-gray-300 rounded-lg text-sm p-2.5 bg-gray-50 h-24 resize-none"></textarea>
                         </div>
                         <div className="bg-gray-100 rounded-lg p-3 flex items-start gap-2">
                            <span className="text-gray-400 mt-0.5"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></span>
                            <p className="text-xs text-gray-500">User Notification: Chinedu will automatically receive an SMS and Email update when you save this change.</p>
                         </div>
                         <button className="w-full bg-blue-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-blue-700 cursor-pointer">Update Status</button>
                         <p className="text-center text-xs text-gray-400">Last updated: Today, 10:42 AM</p>
                      </div>
                   </div>

                   {/* Quick Actions */}
                   <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                      <div className="space-y-3">
                         <button className="w-full flex items-center bg-gray-50 border border-gray-100 rounded-lg p-3 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                            <MessageSquare className="h-4 w-4 mr-3 text-gray-400" /> Message User
                         </button>
                         <button className="w-full flex items-center bg-gray-50 border border-gray-100 rounded-lg p-3 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                            <FileText className="h-4 w-4 mr-3 text-gray-400" /> View Attached Documents
                         </button>
                         <button className="w-full flex items-center bg-red-50 border border-red-100 rounded-lg p-3 text-sm text-red-700 hover:bg-red-100 cursor-pointer">
                            <AlertTriangle className="h-4 w-4 mr-3 text-red-400" /> Report Issue / Delay
                         </button>
                      </div>
                   </div>

                </div>
            </div>
        </div>
    );
}