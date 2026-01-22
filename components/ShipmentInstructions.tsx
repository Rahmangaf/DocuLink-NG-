
import React, { useState } from 'react';
import { Copy, ShieldCheck, Scan, UserCheck } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export const ShipmentInstructions: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const updateCourier = useAppStore(state => state.updateCourier);
  const [tracking, setTracking] = useState('');

  const handleConfirm = () => {
      if (id && tracking) {
          updateCourier(id, tracking, 'inbound');
          navigate('/app/requests');
      }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mb-2">
           <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Awaiting Documents</span>
           <span>Request ID: {id}</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Send your documents to Abuja</h1>
        <p className="text-gray-600 mt-2 max-w-3xl">
          Your request has been approved. The next step is to send your physical documents to our secure processing center in Abuja.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6">
          
          <div className="bg-white border border-gray-200 rounded-xl p-6">
             <div className="flex items-center gap-4 mb-4">
                <span className="w-8 h-8 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center font-bold">1</span>
                <h3 className="text-xl font-bold text-gray-900">Ship to this address</h3>
             </div>
             
             <div className="ml-12 bg-gray-50 border border-gray-200 rounded-lg p-6 font-mono text-sm relative">
                <button className="absolute top-4 right-4 bg-white border border-gray-200 px-3 py-1.5 rounded text-xs font-sans text-gray-600 flex items-center hover:bg-gray-100 cursor-pointer">
                   <Copy className="h-3 w-3 mr-1" /> Copy Address
                </button>
                <div className="space-y-1 text-gray-800">
                   <p className="font-bold">DocuLink NG Intake Center</p>
                   <p>Attn: Verification Unit ({id})</p>
                   <p>Suite 404, Shashilga Court</p>
                   <p>Ahmadu Bello Way, Garki 2</p>
                   <p>Abuja, FCT 900108</p>
                   <p>Nigeria</p>
                </div>
             </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
             <div className="flex items-center gap-4 mb-4">
                <span className="w-8 h-8 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center font-bold">2</span>
                <h3 className="text-xl font-bold text-gray-900">Confirm shipment</h3>
             </div>
             <p className="text-gray-600 text-sm mb-6 pl-12">Enter tracking details so we can monitor arrival.</p>
             
             <div className="pl-12 space-y-3">
                <input 
                    type="text" 
                    placeholder="Enter Courier Tracking Number" 
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm mb-2"
                    value={tracking}
                    onChange={(e) => setTracking(e.target.value)}
                />
                <button 
                  onClick={handleConfirm}
                  disabled={!tracking}
                  className="w-full bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-50"
                >
                   I've sent the package
                </button>
                <button 
                  onClick={() => navigate('/app/dashboard')}
                  className="w-full bg-white border border-gray-200 text-gray-700 rounded-lg py-3 font-medium hover:bg-gray-50 cursor-pointer"
                >
                   I'll do this later
                </button>
             </div>
          </div>

        </div>

        {/* Sidebar */}
        <div className="lg:w-80 space-y-6">
           <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-4">Safety & Handling</h4>
              <div className="space-y-6">
                 <div className="flex gap-3">
                    <ShieldCheck className="h-5 w-5 text-gray-900 flex-shrink-0" />
                    <div>
                       <h5 className="text-sm font-bold text-gray-900">Secure Facility</h5>
                       <p className="text-xs text-gray-500 mt-1">Our Abuja center has 24/7 security and restricted access.</p>
                    </div>
                 </div>
                 <div className="flex gap-3">
                    <Scan className="h-5 w-5 text-gray-900 flex-shrink-0" />
                    <div>
                       <h5 className="text-sm font-bold text-gray-900">Logged Arrival</h5>
                       <p className="text-xs text-gray-500 mt-1">We scan your package immediately upon arrival.</p>
                    </div>
                 </div>
                 <div className="flex gap-3">
                    <UserCheck className="h-5 w-5 text-gray-900 flex-shrink-0" />
                    <div>
                       <h5 className="text-sm font-bold text-gray-900">Vetted Staff</h5>
                       <p className="text-xs text-gray-500 mt-1">Only background-checked legal liaison officers handle your documents.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
