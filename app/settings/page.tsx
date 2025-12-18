'use client';

import DashboardLayout from '../components/DashboardLayout';
import { Settings, Sliders, Bell, LayoutTemplate, Shield, Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">System Configuration</h1>
        <p className="text-gray-500 text-sm mt-1">Manage global settings, appraisal templates, and security.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
         {/* Settings Nav */}
         <div className="w-full lg:w-64 flex-shrink-0 space-y-1">
            <SettingsNavItem label="General Settings" icon={<Settings size={18} />} active />
            <SettingsNavItem label="Appraisal Templates" icon={<LayoutTemplate size={18} />} />
            <SettingsNavItem label="Scoring & Weights" icon={<Sliders size={18} />} />
            <SettingsNavItem label="Notifications" icon={<Bell size={18} />} />
            <SettingsNavItem label="Permissions" icon={<Shield size={18} />} />
         </div>

         {/* Content Area */}
         <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-8">
             <div className="max-w-2xl">
                 <h2 className="text-lg font-bold text-gray-900 mb-6">General Settings</h2>
                 
                 <div className="space-y-6">
                     <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                         <input type="text" defaultValue="Arrow Technologies" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-100 outline-none text-sm" />
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Fiscal Year Start</label>
                            <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-100 outline-none text-sm" />
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Default Currency</label>
                             <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-100 outline-none text-sm bg-white">
                                 <option>USD ($)</option>
                                 <option>EUR (€)</option>
                                 <option>GBP (£)</option>
                             </select>
                        </div>
                     </div>

                     <div className="pt-4 border-t border-gray-100">
                         <h3 className="text-sm font-bold text-gray-900 mb-3">Feature Toggles</h3>
                         <div className="space-y-3">
                             <Toggle label="Enable Peer Reviews (360)" checked />
                             <Toggle label="Allow Negative Ratings" />
                             <Toggle label="Require Comments for Low Scores" checked />
                             <Toggle label="Enable Mobile App Access" checked />
                         </div>
                     </div>

                     <div className="pt-6 mt-6 flex justify-end gap-3">
                         <button className="px-4 py-2 text-gray-500 font-medium hover:text-gray-700">Cancel</button>
                         <button className="px-6 py-2 bg-purple-600 text-white rounded-lg font-bold shadow-sm hover:bg-purple-700 flex items-center gap-2">
                             <Save size={18} /> Save Changes
                         </button>
                     </div>
                 </div>
             </div>
         </div>
      </div>
    </DashboardLayout>
  );
}

function SettingsNavItem({ label, icon, active }: { label: string, icon: any, active?: boolean }) {
    return (
        <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-left transition-colors ${active ? 'bg-purple-50 text-purple-700' : 'text-gray-600 hover:bg-gray-50'}`}>
            {icon}
            {label}
        </button>
    )
}

function Toggle({ label, checked }: { label: string, checked?: boolean }) {
    return (
        <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm text-gray-600">{label}</span>
            <div className={`w-11 h-6 rounded-full relative transition-colors ${checked ? 'bg-purple-600' : 'bg-gray-200'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${checked ? 'left-6' : 'left-1'}`} />
            </div>
        </label>
    )
}
