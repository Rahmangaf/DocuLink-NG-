
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const RequestCompleted: React.FC = () => {
    const navigate = useNavigate();
    const onBack = () => navigate('/app/requests');

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-xs text-gray-500 mb-8 space-x-2">
                <span>Requests</span>
                <span>DL-8821</span>
                <span>Completed</span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Request Completed</h1>

            {/* Success Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center mb-8">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                   <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                   </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Documents Authenticated & Dispatched</h2>
                <p className="text-gray-500 max-w-lg mx-auto">
                   Great news! Your documents have been successfully processed at the Ministry of Foreign Affairs and are currently on their way back to you via courier.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Return Delivery */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                   <h3 className="font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">Return Delivery</h3>
                   <div className="space-y-4 text-sm">
                      <div className="flex justify-between">
                         <span className="text-gray-500">Courier Service</span>
                         <span className="font-medium text-gray-900">GIG Logistics</span>
                      </div>
                      <div className="flex justify-between">
                         <span className="text-gray-500">Est. Delivery</span>
                         <span className="font-medium text-gray-900">Oct 24, 2023</span>
                      </div>
                      <div className="flex justify-between">
                         <span className="text-gray-500">Destination</span>
                         <span className="font-medium text-gray-900">Lagos (Ikeja Hub)</span>
                      </div>
                   </div>
                   <div className="mt-6 bg-gray-50 rounded-lg p-4">
                      <span className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Tracking Number</span>
                      <span className="font-mono font-bold text-gray-900 text-lg">GIG-829384920</span>
                   </div>
                </div>

                {/* Processed Docs */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                   <h3 className="font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">Processed Documents</h3>
                   <div className="space-y-3 mb-8">
                      <div className="text-sm text-gray-900">University Degree Certificate</div>
                      <div className="text-sm text-gray-900">Birth Certificate (NPC)</div>
                      <div className="text-sm text-gray-900">Police Character Certificate</div>
                   </div>
                   
                   <div className="pt-6 border-t border-gray-100 text-sm">
                      <div className="flex justify-between mb-2">
                         <span className="text-gray-500">Reference ID</span>
                         <span className="font-medium text-gray-900">DL-8821</span>
                      </div>
                      <div className="flex justify-between">
                         <span className="text-gray-500">Completed On</span>
                         <span className="font-medium text-gray-900">Oct 21, 2023</span>
                      </div>
                   </div>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
               <h3 className="font-bold text-gray-900 mb-2">Have you received your package?</h3>
               <p className="text-sm text-gray-500 mb-6">Please confirm receipt only after you have physically received and inspected your documents. This will mark the transaction as fully closed.</p>
               <button 
                  onClick={onBack}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 cursor-pointer"
               >
                  Confirm Package Receipt
               </button>
            </div>
        </div>
    );
}
