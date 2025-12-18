'use client';

import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { Settings, Sliders, FileText, CheckCircle, Users } from 'lucide-react';

export default function AdminConfigPage() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <DashboardLayout>
       <div className="max-w-6xl mx-auto space-y-8">
           <div>
               <h1 className="text-2xl font-bold text-gray-900">System Configuration</h1>
               <p className="text-gray-500">Manage templates, competencies, and system-wide settings.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {/* Sidebar Nav */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-fit">
                   <div className="p-4 bg-gray-50 border-b border-gray-100 font-bold text-gray-700 text-xs uppercase tracking-wider">
                       Configuration Hub
                   </div>
                   <nav className="p-2 space-y-1">
                       <NavButton 
                           active={activeTab === 'general'} 
                           onClick={() => setActiveTab('general')} 
                           icon={<Settings size={18} />} 
                           label="General Settings" 
                       />
                       <NavButton 
                           active={activeTab === 'templates'} 
                           onClick={() => setActiveTab('templates')} 
                           icon={<FileText size={18} />} 
                           label="Appraisal Templates" 
                       />
                       <NavButton 
                           active={activeTab === 'competencies'} 
                           onClick={() => setActiveTab('competencies')} 
                           icon={<CheckCircle size={18} />} 
                           label="Competency Library" 
                       />
                       <NavButton 
                           active={activeTab === 'routing'} 
                           onClick={() => setActiveTab('routing')} 
                           icon={<Users size={18} />} 
                           label="Routing & Permissions" 
                       />
                       <NavButton 
                           active={activeTab === 'scoring'} 
                           onClick={() => setActiveTab('scoring')} 
                           icon={<Sliders size={18} />} 
                           label="Scoring Engine" 
                       />
                   </nav>
               </div>

               {/* Content Area */}
               <div className="md:col-span-3">
                   {activeTab === 'general' && <GeneralSettings />}
                   {activeTab === 'templates' && <TemplateBuilder />}
                   {activeTab === 'competencies' && <CompetencyManager />}
                   {activeTab === 'routing' && <RoutingConfig />}
                   {activeTab === 'scoring' && <ScoringConfig />}
               </div>
           </div>
       </div>
    </DashboardLayout>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
    return (
        <button 
           onClick={onClick}
           className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
               active 
                ? 'bg-purple-50 text-purple-700 font-bold' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
           }`}
        >
            {icon}
            {label}
        </button>
    )
}

function GeneralSettings() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">General Settings</h2>
            
            <div className="space-y-4">
                <Toggle label="Enable Anonymous Peer Feedback" description="Allow employees to submit feedback anonymously." checked={true} />
                <Toggle label="360 Degree Feedback" description="Enable full circle feedback collection." checked={true} />
                <Toggle label="Auto-Reminders" description="Send email reminders 3 days before due dates." checked={false} />
            </div>

            <div className="pt-6 border-t border-gray-100 flex justify-end">
                <button className="px-6 py-2 bg-gray-900 text-white rounded-lg font-bold hover:bg-gray-800">Save Changes</button>
            </div>
        </div>
    )
}

function Toggle({ label, description, checked }: { label: string, description: string, checked: boolean }) {
    const [isOn, setIsOn] = useState(checked);
    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="font-bold text-gray-800 text-sm">{label}</p>
                <p className="text-gray-500 text-xs">{description}</p>
            </div>
            <button 
               onClick={() => setIsOn(!isOn)}
               className={`w-12 h-6 rounded-full p-1 transition-colors ${isOn ? 'bg-green-500' : 'bg-gray-300'}`}
            >
                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${isOn ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
        </div>
    )
}

function TemplateBuilder() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                 <h2 className="text-lg font-bold text-gray-900">Appraisal Templates</h2>
                 <button className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700">+ Create Template</button>
             </div>
             
             <div className="space-y-3">
                 {['Annual Review Standard', 'Sales Performance Q4', 'Leadership 360', 'PIP Evaluation'].map(t => (
                     <div key={t} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded flex items-center justify-center font-bold text-xs">DOC</div>
                              <span className="font-medium text-gray-800 font-sm">{t}</span>
                          </div>
                          <button className="text-xs text-blue-600 font-medium hover:underline">Edit Structure</button>
                     </div>
                 ))}
             </div>
        </div>
    )
}

function CompetencyManager() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Competency Library</h2>
             <p className="text-gray-500">Manage the global list of competencies available for templates.</p>
             <div className="p-12 text-center border-2 border-dashed border-gray-200 rounded-xl">
                 <p className="text-gray-400 mb-4">Competency list visualization placeholder</p>
                 <button className="px-4 py-2 border border-gray-300 rounded text-gray-700 text-sm hover:bg-gray-50">Import from CSV</button>
             </div>
        </div>
    )
}

function RoutingConfig() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Routing & Approval Paths</h2>
             <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex gap-3 text-sm text-blue-800">
                 <CheckCircle size={20} className="shrink-0" />
                 <p>Default Workflow: <strong>Employee Self-Eval → Manager Eval → Calibration → Signature</strong></p>
             </div>
             <p className="text-sm text-gray-600 mt-4">Defining custom routing logic is a future enhancement.</p>
        </div>
    )
}

function ScoringConfig() {
     return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Scoring Engine & Weights</h2>
             <div className="grid grid-cols-2 gap-4">
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Max Score Scale</label>
                      <select className="w-full border border-gray-300 rounded-lg p-2 text-sm">
                          <option>5-Point Scale</option>
                          <option>10-Point Scale</option>
                          <option>Pass/Fail</option>
                      </select>
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Weight Calculation</label>
                      <select className="w-full border border-gray-300 rounded-lg p-2 text-sm">
                          <option>Weighted Average</option>
                          <option>Simple Average</option>
                      </select>
                  </div>
             </div>
        </div>
     )
}
