import React, { useState } from 'react';
import { DocumentType, Urgency } from '../types';
import { CHECKLISTS, PRICING } from '../constants';
import { ArrowRight, ArrowLeft, FileText, Check, AlertTriangle, ShieldCheck, Lock } from 'lucide-react';

interface RequestWizardProps {
  onComplete: () => void;
  onCancel: () => void;
}

export const RequestWizard: React.FC<RequestWizardProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    docType: '',
    country: '',
    embassy: '',
    urgency: Urgency.Regular,
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const calculateTotal = () => {
    let total = PRICING.handlingFee + PRICING.mofaFee + PRICING.moeFee + PRICING.courierLocal;
    if (formData.urgency === Urgency.Express) {
      total = total * 1.5;
    }
    return total;
  };

  const renderStep1 = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="mb-2">
        <h3 className="text-2xl font-bold text-gray-900">Document Details</h3>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
        <select 
          className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 border text-gray-700 cursor-pointer"
          value={formData.docType}
          onChange={(e) => setFormData({...formData, docType: e.target.value})}
        >
          <option value="" disabled>Select document type...</option>
          {Object.values(DocumentType).map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <p className="mt-2 text-sm text-gray-500">Note: Only original documents issued in Nigeria are accepted.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Destination Country</label>
          <select 
            className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 border text-gray-700 cursor-pointer"
            value={formData.country}
            onChange={(e) => setFormData({...formData, country: e.target.value})}
          >
            <option value="" disabled>Select country...</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="USA">USA</option>
            <option value="Canada">Canada</option>
            <option value="Germany">Germany</option>
            <option value="Italy">Italy</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Embassy for Legalization</label>
          <select 
            className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 border text-gray-700 cursor-pointer"
            value={formData.embassy}
            onChange={(e) => setFormData({...formData, embassy: e.target.value})}
          >
            <option value="" disabled>Select embassy...</option>
            <option value="UK High Commission">UK High Commission</option>
            <option value="US Embassy">US Embassy</option>
            <option value="Italian Embassy, Abuja">Italian Embassy, Abuja</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Processing Urgency</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            className={`border rounded-lg p-5 cursor-pointer transition-all relative ${formData.urgency === Urgency.Regular ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-gray-200 hover:border-gray-300'}`}
            onClick={() => setFormData({...formData, urgency: Urgency.Regular})}
          >
            <div className="flex justify-between items-start">
               <div>
                 <span className="font-semibold text-gray-900 block">Standard Processing</span>
                 <span className="text-sm text-gray-600 block mt-1">5-7 working days</span>
                 <span className="text-sm font-bold text-gray-900 block mt-2">₦15,000 / doc</span>
               </div>
               <div className={`h-5 w-5 rounded-full border flex items-center justify-center ${formData.urgency === Urgency.Regular ? 'border-blue-600' : 'border-gray-300'}`}>
                 {formData.urgency === Urgency.Regular && <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />}
               </div>
            </div>
          </div>

          <div 
            className={`border rounded-lg p-5 cursor-pointer transition-all relative ${formData.urgency === Urgency.Express ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-gray-200 hover:border-gray-300'}`}
            onClick={() => setFormData({...formData, urgency: Urgency.Express})}
          >
            <div className="flex justify-between items-start">
               <div>
                 <span className="font-semibold text-gray-900 block">Express Processing</span>
                 <span className="text-sm text-gray-600 block mt-1">2-3 working days</span>
                 <span className="text-sm font-bold text-gray-900 block mt-2">₦30,000 / doc</span>
               </div>
               <div className={`h-5 w-5 rounded-full border flex items-center justify-center ${formData.urgency === Urgency.Express ? 'border-blue-600' : 'border-gray-300'}`}>
                 {formData.urgency === Urgency.Express && <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />}
               </div>
            </div>
          </div>
        </div>
        <p className="mt-2 text-xs text-gray-500 flex items-center">
          <span className="inline-block border border-gray-400 rounded-full w-3.5 h-3.5 text-[9px] text-center leading-3 mr-1 text-gray-600">i</span>
          Timelines start after we physically receive your document in Abuja.
        </p>
      </div>

      <button 
        onClick={nextStep}
        className="w-full bg-blue-600 text-white rounded-lg py-3.5 font-medium hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 flex items-center justify-center cursor-pointer"
      >
        Continue to Courier <ArrowRight className="ml-2 h-4 w-4" />
      </button>

      <div className="flex justify-center items-center gap-6 mt-4 text-xs text-gray-500">
         <span className="flex items-center"><ShieldCheck className="h-3 w-3 mr-1" /> Secure Handling</span>
         <span className="flex items-center"><span className="h-3 w-3 mr-1 border border-gray-400 rounded-full flex items-center justify-center text-[8px]">L</span> Based in Abuja</span>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Required Documents</h3>
      <p className="text-gray-600 mb-8">Please ensure you have the original physical copies of the following items ready for collection or shipping.</p>

      {/* Summary Box */}
      <div className="bg-gray-50 rounded-lg p-4 mb-8 grid grid-cols-3 gap-4 border border-gray-100">
         <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Target Country</span>
            <span className="text-sm font-semibold text-gray-900">{formData.country || 'Italy'}</span>
         </div>
         <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Process</span>
            <span className="text-sm font-semibold text-gray-900">Education Legalization</span>
         </div>
         <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Embassy</span>
            <span className="text-sm font-semibold text-gray-900">{formData.embassy || 'Italian Embassy, Abuja'}</span>
         </div>
      </div>

      <div className="mb-8">
        <h4 className="font-bold text-gray-900 mb-4">Checklist</h4>
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4 flex items-start">
             <div className="h-5 w-5 rounded border border-gray-300 mr-4 mt-0.5"></div>
             <div>
                <span className="block text-sm font-semibold text-gray-900">Original University Degree Certificate</span>
                <span className="block text-sm text-gray-500 mt-1">Must be the original hard copy issued by the institution. Photocopies not accepted for this stage.</span>
             </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 flex items-start">
             <div className="h-5 w-5 rounded border border-gray-300 mr-4 mt-0.5"></div>
             <div>
                <span className="block text-sm font-semibold text-gray-900">Official Academic Transcripts</span>
                <span className="block text-sm text-gray-500 mt-1">Must be sealed in an official envelope from the university registrar.</span>
             </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 flex items-start">
             <div className="h-5 w-5 rounded border border-gray-300 mr-4 mt-0.5"></div>
             <div>
                <span className="block text-sm font-semibold text-gray-900">Sworn Court Affidavit</span>
                <span className="block text-sm text-gray-500 mt-1">High Court affidavit declaring the authenticity of your documents.</span>
             </div>
          </div>
           <div className="border border-gray-200 rounded-lg p-4 flex items-start">
             <div className="h-5 w-5 rounded border border-gray-300 mr-4 mt-0.5"></div>
             <div>
                <span className="block text-sm font-semibold text-gray-900">International Passport Copy</span>
                <span className="block text-sm text-gray-500 mt-1">Clear photocopy of the data page of your valid international passport.</span>
             </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h4 className="font-bold text-gray-900 mb-4">Preparation Instructions</h4>
        <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 pl-2">
           <li>Do not laminate any original documents. The Ministry of Foreign Affairs cannot authenticate laminated papers.</li>
           <li>Ensure all signatures on affidavits are done in blue ink if possible, though black is acceptable.</li>
           <li>Remove any plastic folders or binders; place documents in a standard manila envelope.</li>
        </ul>
      </div>

      <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 flex items-start mb-8">
         <AlertTriangle className="h-5 w-5 text-orange-600 mr-3 flex-shrink-0 mt-0.5" />
         <div>
            <h5 className="text-sm font-bold text-orange-800">Physical Submission Required</h5>
            <p className="text-sm text-orange-700 mt-1 leading-relaxed">
              This process requires your actual physical documents to be presented at the Ministry in Abuja. You will need to send these via our partner courier or drop them off at a designated hub in the next step.
            </p>
         </div>
      </div>

      <div className="flex justify-between items-center pt-4">
        <button 
           onClick={prevStep}
           className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
        >
          Back to Selection
        </button>
        <button 
           onClick={nextStep}
           className="px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 shadow-sm flex items-center cursor-pointer"
        >
          I have these ready, Continue <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="mb-2">
        <h3 className="text-2xl font-bold text-gray-900">Review Request Details</h3>
      </div>
      <p className="text-gray-600 mb-8">Confirm timeline and costs for your {formData.docType || 'University Transcript'} Authentication.</p>
      
      <div className="flex flex-col lg:flex-row gap-8">
         {/* Left Col: Timeline */}
         <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
               <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-gray-100 rounded">
                     <span className="block border-2 border-gray-400 rounded-sm w-3 h-3"></span>
                  </div>
                  <span className="font-bold text-gray-900">Estimated Timeline</span>
               </div>
               <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded">10-15 Days</span>
            </div>

            <div className="space-y-8 relative pl-2">
               <div className="absolute top-2 left-[21px] bottom-4 w-0.5 bg-gray-200"></div>
               
               <div className="relative flex items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold z-10 mr-4 text-sm flex-shrink-0">1</div>
                  <div>
                     <h5 className="text-sm font-bold text-gray-900">Document Pickup & Verification</h5>
                     <p className="text-xs text-gray-500 mt-0.5">Courier collects from your location. Admin verifies physical copy integrity.</p>
                  </div>
               </div>
               <div className="relative flex items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold z-10 mr-4 text-sm flex-shrink-0">2</div>
                  <div>
                     <h5 className="text-sm font-bold text-gray-900">Ministry of Education (FME)</h5>
                     <p className="text-xs text-gray-500 mt-0.5">Submission, queue management, and authentication stamping.</p>
                  </div>
               </div>
               <div className="relative flex items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold z-10 mr-4 text-sm flex-shrink-0">3</div>
                  <div>
                     <h5 className="text-sm font-bold text-gray-900">Ministry of Foreign Affairs (MFA)</h5>
                     <p className="text-xs text-gray-500 mt-0.5">Legalization and official sealing.</p>
                  </div>
               </div>
               <div className="relative flex items-start">
                  <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-400 border border-gray-300 flex items-center justify-center font-bold z-10 mr-4 text-sm flex-shrink-0">4</div>
                  <div>
                     <h5 className="text-sm font-bold text-gray-900">Return Dispatch</h5>
                     <p className="text-xs text-gray-500 mt-0.5">Secure return via registered courier to your address.</p>
                  </div>
               </div>
            </div>

            <div className="mt-8 bg-orange-50 border border-orange-100 rounded-lg p-4">
               <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-orange-800 leading-relaxed">
                     Please Note: Government processing times in Abuja can vary due to strikes, holidays, or administrative delays. The timeline above is an estimate based on current average processing speeds. We will notify you immediately of any delays.
                  </p>
               </div>
            </div>
         </div>

         {/* Right Col: Cost */}
         <div className="lg:w-96">
            <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
               <h4 className="font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Cost Breakdown</h4>
               <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                     <span className="text-gray-600">Govt. Fees (Remita)</span>
                     <span className="font-medium text-gray-900">₦15,000</span>
                  </div>
                  <div className="flex justify-between">
                     <span className="text-gray-600">Processing & Handling</span>
                     <span className="font-medium text-gray-900">₦25,000</span>
                  </div>
                  <div className="flex justify-between">
                     <span className="text-gray-600">Logistics (Pick-up & Return)</span>
                     <span className="font-medium text-gray-900">₦8,500</span>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                     <span className="font-bold text-gray-900">Total Estimate</span>
                     <span className="text-xl font-bold text-gray-900">₦48,500</span>
                  </div>
               </div>

               <button 
                  onClick={onComplete}
                  className="w-full mt-8 bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 shadow-sm cursor-pointer"
               >
                  Proceed with Request
               </button>

               <div className="mt-4 text-center">
                  <button onClick={prevStep} className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer">Back to Document Details</button>
               </div>
               
               <div className="mt-6 pt-4 border-t border-gray-50 flex justify-center text-xs text-gray-400 items-center">
                  <Lock className="h-3 w-3 mr-1" /> Secure Payment Processing
               </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
               <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="h-5 w-5 text-gray-900" />
                  <span className="font-bold text-gray-900">What this service covers</span>
               </div>
               <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                     <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                     <span>Physical representation at all required government ministries in Abuja.</span>
                  </li>
                  <li className="flex items-start gap-2">
                     <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                     <span>Handling of all official filing fees and generation of Remita receipts.</span>
                  </li>
                  <li className="flex items-start gap-2">
                     <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                     <span>Real-time status updates (SMS & Email) at every completed step.</span>
                  </li>
                  <li className="flex items-start gap-2">
                     <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                     <span>Secure document handling and insured return logistics.</span>
                  </li>
               </ul>
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-6">
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <span className="text-sm font-medium text-gray-500">New Application</span>
        </div>

        <div className="flex items-center justify-between px-4 relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-0.5 bg-gray-200 -z-10"></div>
          
          <div className={`flex flex-col items-center bg-white px-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm mb-2 ${step >= 1 ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}>1</div>
            <span className="text-xs font-semibold">Details</span>
          </div>
          
          <div className={`flex flex-col items-center bg-white px-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm mb-2 ${step >= 2 ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}>2</div>
            <span className="text-xs font-semibold">Checklist</span>
          </div>
          
          <div className={`flex flex-col items-center bg-white px-2 ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm mb-2 ${step >= 3 ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}>3</div>
            <span className="text-xs font-semibold">Review</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </div>
    </div>
  );
};