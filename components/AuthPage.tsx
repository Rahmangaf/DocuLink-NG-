import React, { useState } from 'react';
import { ViewState } from '../types';
import { FileText, Lock, Mail, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface AuthPageProps {
  onLogin: () => void;
  onSignup: () => void;
  view: 'login' | 'signup';
  setView: (view: ViewState) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onSignup, view, setView }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-12">
        <div className="mb-10">
           <div className="flex items-center gap-2 mb-8">
              <div className="bg-gray-900 text-white p-2 rounded-lg">
                <FileText className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-gray-900">DocuLink NG</span>
           </div>
           
           <h1 className="text-4xl font-bold text-gray-900 mb-3">
             {view === 'signup' ? 'Create your account' : 'Welcome back'}
           </h1>
           <p className="text-gray-500">
             {view === 'signup' 
               ? 'Start your secure document application today.' 
               : 'Log in to track your document legalization status.'}
           </p>
        </div>

        <div className="space-y-6 max-w-md">
          {view === 'signup' && (
            <div className="grid grid-cols-2 gap-0 border border-gray-200 rounded-lg p-1 bg-gray-50 mb-6">
              <button className="py-2 text-sm font-medium bg-white shadow-sm rounded-md text-gray-900 cursor-pointer">Sign Up</button>
              <button 
                onClick={() => setView('login')}
                className="py-2 text-sm font-medium text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                Log In
              </button>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="name@example.com"
              />
            </div>
          </div>

          {view === 'signup' && (
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
               <div className="flex">
                 <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm font-medium">
                   +234
                 </span>
                 <input
                   type="tel"
                   className="flex-1 block w-full px-3 py-3 border border-gray-300 rounded-r-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                   placeholder="800 000 0000"
                 />
               </div>
             </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="••••••••"
              />
              <div 
                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
              </div>
            </div>
          </div>

          <button
            onClick={view === 'signup' ? onSignup : onLogin}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-[#0052CC] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
          >
            {view === 'signup' ? 'Create Account' : 'Log In'}
          </button>

          {view === 'signup' && (
            <div className="bg-gray-50 rounded-lg p-4 flex items-start gap-3 mt-4">
              <ShieldCheck className="h-5 w-5 text-blue-600 mt-0.5" />
              <p className="text-xs text-gray-500">
                Your data is encrypted and 100% confidential.
              </p>
            </div>
          )}

          <p className="text-center text-xs text-gray-500 mt-4">
            By joining, you agree to our <a href="#" className="text-blue-600 underline cursor-pointer">Terms of Service</a> and <a href="#" className="text-blue-600 underline cursor-pointer">Privacy Policy</a>.
          </p>
        </div>
      </div>

      {/* Right Content - Marketing/Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F8FAFC] flex-col justify-center px-12 relative overflow-hidden">
        <div className="max-w-lg z-10 relative">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
            Secure document legalization in Abuja, without the travel.
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            We handle the Ministry of Education, MoFA, and Embassy processes for you. Track every step online with bank-grade security.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="" />
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="" />
              <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64" alt="" />
            </div>
            <span className="text-sm font-medium text-gray-600">Trusted by 5,000+ Nigerians globally</span>
          </div>
        </div>
        
        {/* Abstract shapes/map illustration placeholder */}
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
           <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
             <path fill="#0F172A" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,71.4,32.3C60.6,43.1,50.3,51.8,39,59.4C27.7,67,15.4,73.5,1.8,70.3C-11.8,67.1,-26.7,54.2,-40.4,43.6C-54.1,33,-66.6,24.7,-74.2,12.8C-81.8,0.9,-84.5,-14.6,-79.1,-28.4C-73.7,-42.2,-60.2,-54.3,-46.6,-61.8C-33,-69.3,-19.3,-72.2,-5.2,-72.3C8.9,-72.4,30.5,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
           </svg>
        </div>
      </div>
    </div>
  );
};