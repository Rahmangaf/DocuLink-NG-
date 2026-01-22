import React from 'react';
import { ViewState } from '../types';
import { CheckCircle2, Shield, Clock, MapPin, PlayCircle, FileText, Box, Building2, Truck, Check, Twitter, Linkedin, Instagram } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Section */}
      <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8 text-center bg-[#F3F7FA]">
        <div className="max-w-5xl mx-auto">
          
          {/* Badge */}
          <div className="inline-flex items-center bg-gray-200/60 rounded-full px-4 py-1.5 mb-8">
            <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
            <span className="text-sm font-medium text-gray-600">Now accepting requests for MoE and MoFA Abuja</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15] mb-6">
            Legalize your documents in<br className="hidden md:block"/> Abuja without the travel.
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Secure handling, transparent tracking, and verified processing at government offices. We handle the bureaucracy so you stay safe.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-20">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 shadow-sm cursor-pointer"
            >
              Start Legalization Request
            </button>
            <button className="w-full sm:w-auto bg-white text-gray-900 border border-gray-200 px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-gray-50 transition-colors flex items-center justify-center cursor-pointer">
              <PlayCircle className="h-5 w-5 mr-2 text-gray-500" />
              How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-[#F8FAFC] border-y border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex items-center justify-center space-x-2 text-gray-600">
              <Shield className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium">Secure Document Handling</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-600">
              <Clock className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium">Real-time Status Updates</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-600">
              <CheckCircle2 className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium">Verified Abuja Agents</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-600">
              <Building2 className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium">Official Gov. Channels</span>
            </div>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, transparent process.</h2>
            <p className="text-gray-600 text-lg">We bridge the gap between you and the Federal Secretariat.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <FileText className="h-6 w-6 text-gray-900" />
              </div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">STEP 01</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Start Request Online</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Tell us which documents you have and where they need to go. See transparent pricing and requirements instantly.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
               <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Box className="h-6 w-6 text-gray-900" />
              </div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">STEP 02</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Send Documents</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ship your physical documents via courier or drop them off at our partner hubs. We confirm receipt immediately.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
               <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Building2 className="h-6 w-6 text-gray-900" />
              </div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">STEP 03</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">We Process in Abuja</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our verified agents physically take your files to MoE, MoFA, or Embassies. You get updates at every desk.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative">
               <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Truck className="h-6 w-6 text-gray-900" />
              </div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">STEP 04</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Return Delivery</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Once legalized, we ship your documents back to you via secure courier with tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-[#EBF3FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1000&auto=format&fit=crop" 
                alt="Stack of documents" 
                className="rounded-xl shadow-2xl w-full object-cover h-96"
              />
            </div>
            <div className="md:w-1/2 space-y-8">
              <h2 className="text-3xl font-bold text-gray-900">Why trust DocuLink NG?</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Check className="h-6 w-6 text-gray-900 mt-0.5 flex-shrink-0" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">Safety First.</h4>
                    <p className="text-gray-600 mt-1">Avoid the risks of road travel and uncertain security situations. Stay home while we work.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Check className="h-6 w-6 text-gray-900 mt-0.5 flex-shrink-0" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">No "Black Market" Pricing.</h4>
                    <p className="text-gray-600 mt-1">Transparent fees for government processing and service charges. No surprise bills.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Check className="h-6 w-6 text-gray-900 mt-0.5 flex-shrink-0" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">Chain of Custody.</h4>
                    <p className="text-gray-600 mt-1">We track who holds your document at every stage. Complete audit trail available.</p>
                  </div>
                </div>
              </div>

              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer">
                See Verified Reviews
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F8FAFC] py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-gray-900 text-white p-1.5 rounded-lg mr-2">
                   <FileText className="h-4 w-4" />
                </div>
                <span className="text-lg font-bold text-gray-900">DocuLink NG</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Simplifying document authentication for Nigerians everywhere.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Services</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Ministry of Education</a></li>
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Ministry of Foreign Affairs</a></li>
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Embassy Attestation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Contact</a></li>
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Track Request</a></li>
                <li><a href="#" className="hover:text-blue-600 cursor-pointer">Pricing</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500 mb-4 md:mb-0">
              © {new Date().getFullYear()} DocuLink NG. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};