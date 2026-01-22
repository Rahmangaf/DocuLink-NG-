import React from 'react';
import { Copy, ShieldCheck, Scan, UserCheck, MessageCircle } from 'lucide-react';

interface ShipmentInstructionsProps {
  onConfirm: () => void;
  onLater: () => void;
}

export const ShipmentInstructions: React.FC<ShipmentInstructionsProps> = ({ onConfirm, onLater }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mb-2">
           <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Awaiting Documents</span>
           <span>Request ID: DL-8829-ABJ</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Send your documents to Abuja</h1>
        <p className="text-gray-600 mt-2 max-w-3xl">
          Your request has been approved. The next step is to send your physical documents to our secure processing center in Abuja. We will handle the legalization process from there.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6">
          
          {/* Step 1 */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
             <div className="flex items-center gap-4 mb-4">
                <span className="w-8 h-8 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center font-bold">1</span>
                <h3 className="text-xl font-bold text-gray-900">Prepare your package</h3>
             </div>
             <p className="text-gray-600 text-sm mb-6 pl-12">Please ensure your package includes ONLY the following items to avoid processing delays.</p>
             <div className="pl-12 space-y-4">
                <div className="flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5"><div className="w-3 h-3 text-gray-700 text-[10px] flex items-center justify-center">✓</div></div>
                   <div>
                      <span className="block text-sm font-medium text-gray-900">Original University Degree Certificate</span>
                      <span className="block text-xs text-gray-500">Do not send photocopies unless notarized.</span>
                   </div>
                </div>
                <div className="flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5"><div className="w-3 h-3 text-gray-700 text-[10px] flex items-center justify-center">✓</div></div>
                   <div>
                      <span className="block text-sm font-medium text-gray-900">Original Academic Transcript</span>
                      <span className="block text-xs text-gray-500">Must be signed and stamped by the registrar.</span>
                   </div>
                </div>
                <div className="flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5"><div className="w-3 h-3 text-gray-700 text-[10px] flex items-center justify-center">✓</div></div>
                   <div>
                      <span className="block text-sm font-medium text-gray-900">Request ID Sheet</span>
                      <span className="block text-xs text-gray-500">Write "DL-8829-ABJ" clearly on a piece of paper or <a href="#" className="underline cursor-pointer">print this slip</a>.</span>
                   </div>
                </div>
             </div>

             <div className="mt-6 ml-12 bg-orange-50 border border-orange-100 rounded-lg p-4 flex items-start gap-3">
                <span className="text-orange-500 mt-0.5">⚠️</span>
                <p className="text-sm text-orange-800">
                   Important: Do not include cash or gifts in the envelope. All government fees have already been paid securely via the platform.
                </p>
             </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
             <div className="flex items-center gap-4 mb-4">
                <span className="w-8 h-8 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center font-bold">2</span>
                <h3 className="text-xl font-bold text-gray-900">Ship to this address</h3>
             </div>
             <p className="text-gray-600 text-sm mb-6 pl-12">Use a trusted courier (DHL, FedEx, GIG Logistics, UPS) for tracking capability.</p>
             
             <div className="ml-12 bg-gray-50 border border-gray-200 rounded-lg p-6 font-mono text-sm relative">
                <button className="absolute top-4 right-4 bg-white border border-gray-200 px-3 py-1.5 rounded text-xs font-sans text-gray-600 flex items-center hover:bg-gray-100 cursor-pointer">
                   <Copy className="h-3 w-3 mr-1" /> Copy Address
                </button>
                <div className="space-y-1 text-gray-800">
                   <p className="font-bold">DocuLink NG Intake Center</p>
                   <p>Attn: Verification Unit (DL-8829-ABJ)</p>
                   <p>Suite 404, Shashilga Court</p>
                   <p>Ahmadu Bello Way, Garki 2</p>
                   <p>Abuja, FCT 900108</p>
                   <p>Nigeria</p>
                   <br/>
                   <p>Phone: +234 800 DOCULINK</p>
                </div>
             </div>

             <div className="ml-12 mt-6 grid grid-cols-2 gap-4">
                <div className="border border-gray-100 rounded-lg p-4">
                   <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Recommended Couriers</span>
                   <div className="flex gap-2 mt-2">
                      <span className="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-gray-600">DHL</span>
                      <span className="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-gray-600">FedEx</span>
                      <span className="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-gray-600">GIG</span>
                   </div>
                </div>
                <div className="border border-gray-100 rounded-lg p-4">
                   <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Drop-off Option</span>
                   <p className="text-xs text-gray-600 mt-2">In Abuja? You can drop off at our center Mon-Fri, 9am - 4pm.</p>
                </div>
             </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
             <div className="flex items-center gap-4 mb-4">
                <span className="w-8 h-8 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center font-bold">3</span>
                <h3 className="text-xl font-bold text-gray-900">Confirm shipment</h3>
             </div>
             <p className="text-gray-600 text-sm mb-6 pl-12">Once you have handed over the package, enter the tracking details so we can monitor its arrival.</p>
             
             <div className="pl-12 space-y-3">
                <button 
                  onClick={onConfirm}
                  className="w-full bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                   I've sent the package - Enter Tracking Info
                </button>
                <button 
                  onClick={onLater}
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
                       <p className="text-xs text-gray-500 mt-1">Our Abuja center has 24/7 security and restricted access. Your documents are stored in fire-proof safes.</p>
                    </div>
                 </div>
                 <div className="flex gap-3">
                    <Scan className="h-5 w-5 text-gray-900 flex-shrink-0" />
                    <div>
                       <h5 className="text-sm font-bold text-gray-900">Logged Arrival</h5>
                       <p className="text-xs text-gray-500 mt-1">We scan your package immediately upon arrival and send you a photo confirmation.</p>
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

           <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                 <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=64&h=64" className="w-10 h-10 rounded-full object-cover" alt="Support" />
                 <div>
                    <h5 className="text-sm font-bold text-gray-900">Need help sending?</h5>
                    <p className="text-xs text-gray-500">Chat with Chioma</p>
                 </div>
              </div>
              <p className="text-xs text-gray-500 mb-4">If you are unsure about which courier to use or how to package your documents, I can help guide you.</p>
              <button className="w-full bg-white border border-gray-200 py-2 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 cursor-pointer">Start Live Chat</button>
           </div>
           
           <div className="text-center">
              <a href="#" className="text-xs text-gray-500 underline cursor-pointer">Read our Packaging Guide</a>
           </div>
        </div>
      </div>
    </div>
  );
};