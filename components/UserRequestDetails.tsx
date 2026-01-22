
import React from 'react';
import { Check, Truck, Building2, FileCheck, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const UserRequestDetails: React.FC = () => {
    const navigate = useNavigate();
    const onBack = () => navigate('/app/requests');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
                <div>
                   <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <button onClick={onBack} className="hover:text-gray-900 cursor-pointer">Requests</button>
                      <span>/</span>
                      <span>#DL-NG-8892</span>
                   </div>
                   <h1 className="text-3xl font-bold text-gray-900">Request #DL-NG-8892</h1>
                   <p className="text-gray-500 text-sm mt-1">Started on Oct 20, 2024 • Federal Ministry of Education Route</p>
                </div>
                <div className="flex gap-3">
                   <button className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer">
                      Receipt
                   </button>
                   <button className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 flex items-center gap-2 cursor-pointer">
                      <MessageCircle className="h-4 w-4" /> Contact Support
                   </button>
                </div>
            </div>

            {/* Timeline Row */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
               <h3 className="text-lg font-bold text-gray-900 mb-8">Status Timeline</h3>
               
               <div className="relative">
                  {/* Line */}
                  <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-200"></div>
                  
                  <div className="grid grid-cols-5 gap-4 relative">
                     {/* Step 1 */}
                     <div className="flex flex-col items-center text-center">
                        <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center z-10 mb-4">
                           <Check className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-medium text-gray-500">Request Sent</span>
                     </div>
                     {/* Step 2 */}
                     <div className="flex flex-col items-center text-center">
                        <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center z-10 mb-4">
                           <Check className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-medium text-gray-500">Courier Received</span>
                     </div>
                     {/* Step 3 */}
                     <div className="flex flex-col items-center text-center">
                        <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center z-10 mb-4">
                           <span className="font-bold text-sm">3</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">Ministry of Education</span>
                     </div>
                     {/* Step 4 */}
                     <div className="flex flex-col items-center text-center">
                        <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-300 text-gray-400 flex items-center justify-center z-10 mb-4">
                           <span className="font-bold text-sm">4</span>
                        </div>
                        <span className="text-xs font-medium text-gray-500">Ministry of Foreign Affairs</span>
                     </div>
                     {/* Step 5 */}
                     <div className="flex flex-col items-center text-center">
                        <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-300 text-gray-400 flex items-center justify-center z-10 mb-4">
                           <span className="font-bold text-sm">5</span>
                        </div>
                        <span className="text-xs font-medium text-gray-500">Ready for Dispatch</span>
                     </div>
                  </div>
               </div>

               <div className="mt-8 bg-gray-50 rounded-lg p-4 flex items-start gap-3 border border-gray-100">
                  <div className="mt-0.5 text-teal-600">
                     <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                     <h4 className="text-sm font-bold text-gray-900">Current Stage: Ministry of Education (MoE)</h4>
                     <p className="text-sm text-gray-600 mt-1">Your document has been submitted to the MoE authentication desk. Standard processing time is 48-72 hours.</p>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* Tracking History */}
               <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Tracking History</h3>
                  <div className="space-y-8 relative pl-2">
                     <div className="absolute top-2 left-[7px] bottom-2 w-0.5 bg-gray-200"></div>
                     
                     <div className="relative pl-6">
                        <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-teal-600 border-2 border-white"></div>
                        <div className="flex justify-between items-start">
                           <div>
                              <h5 className="text-sm font-bold text-gray-900">Submitted to MoE Authentication Desk</h5>
                              <p className="text-sm text-gray-500 mt-1">Admin submitted physical document at Federal Secretariat Complex, Abuja.</p>
                           </div>
                           <span className="text-xs text-gray-400 whitespace-nowrap">Today, 10:30 AM</span>
                        </div>
                     </div>

                     <div className="relative pl-6">
                        <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gray-300 border-2 border-white"></div>
                        <div className="flex justify-between items-start">
                           <div>
                              <h5 className="text-sm font-bold text-gray-900">Document Verified by Admin</h5>
                              <p className="text-sm text-gray-500 mt-1">Document contents verified against request details. Condition: Good.</p>
                           </div>
                           <span className="text-xs text-gray-400 whitespace-nowrap">Today, 09:15 AM</span>
                        </div>
                     </div>

                     <div className="relative pl-6">
                        <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gray-300 border-2 border-white"></div>
                        <div className="flex justify-between items-start">
                           <div>
                              <h5 className="text-sm font-bold text-gray-900">Received at Intake Center</h5>
                              <p className="text-sm text-gray-500 mt-1">Package received from DHL Courier. Tracking #992837412.</p>
                           </div>
                           <span className="text-xs text-gray-400 whitespace-nowrap">Yesterday, 4:45 PM</span>
                        </div>
                     </div>

                     <div className="relative pl-6">
                        <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gray-300 border-2 border-white"></div>
                        <div className="flex justify-between items-start">
                           <div>
                              <h5 className="text-sm font-bold text-gray-900">Payment Confirmed</h5>
                              <p className="text-sm text-gray-500 mt-1">Transaction ID: #PAY-882910. Amount: ₦45,000.</p>
                           </div>
                           <span className="text-xs text-gray-400 whitespace-nowrap">Oct 20, 2:30 PM</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Right Column: Details & Logistics */}
               <div className="space-y-6">
                  {/* Doc Details */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                     <h3 className="text-lg font-bold text-gray-900 mb-4">Document Details</h3>
                     <div className="space-y-4">
                        <div>
                           <span className="text-xs text-gray-500 block mb-1">Document Type</span>
                           <span className="text-sm font-medium text-gray-900">University Degree Certificate</span>
                        </div>
                        <div>
                           <span className="text-xs text-gray-500 block mb-1">Issuing Institution</span>
                           <span className="text-sm font-medium text-gray-900">University of Lagos (UNILAG)</span>
                        </div>
                        <div>
                           <span className="text-xs text-gray-500 block mb-1">Owner Name</span>
                           <span className="text-sm font-medium text-gray-900">Chinedu Emeka Okeke</span>
                        </div>
                        <div>
                           <span className="text-xs text-gray-500 block mb-1">Target Destination</span>
                           <div className="flex items-center gap-2">
                              <div className="w-5 h-3 bg-gray-200 border border-gray-300"></div>
                              <span className="text-sm font-medium text-gray-900">Poland</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Logistics */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                     <h3 className="text-lg font-bold text-gray-900 mb-4">Logistics</h3>
                     <div className="space-y-6">
                        <div className="flex gap-3">
                           <div className="w-10 h-10 bg-yellow-400 rounded flex items-center justify-center font-bold text-xs">DHL</div>
                           <div>
                              <span className="text-xs text-gray-500 block">Inbound Courier</span>
                              <span className="text-sm font-bold text-gray-900">#992837412</span>
                           </div>
                        </div>
                        <div className="flex gap-3 pt-4 border-t border-gray-100">
                           <div className="w-10 h-10 bg-gray-50 border border-gray-200 rounded flex items-center justify-center">
                              <Truck className="h-5 w-5 text-gray-400" />
                           </div>
                           <div>
                              <span className="text-xs text-gray-500 block">Outbound Delivery</span>
                              <span className="text-sm font-bold text-gray-900">Pending Dispatch</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
        </div>
    );
}
