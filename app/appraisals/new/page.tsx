'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '../../components/DashboardLayout';
import { useApp } from '../../context/store';
import { CheckCircle, ChevronRight, User, Calendar, LayoutTemplate } from 'lucide-react';
import { MOCK_TEMPLATES } from '../../lib/mock-data';
import Avatar from '../../components/Avatar';

export default function CreateAppraisalPage() {
  const router = useRouter();
  const { users, currentUser } = useApp();
  const [step, setStep] = useState(1);
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [config, setConfig] = useState({
     startDate: '2025-01-01',
     endDate: '2025-12-31',
     dueDate: '2026-01-15'
  });

  const employees = users.filter(u => u.role === 'user');

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);
  const handleCreate = () => {
     // In a real app, this would dispatch to store/API
     // For prototype, just go back to list
     router.push('/appraisals?success=true');
  };

  return (
    <DashboardLayout>
       <div className="max-w-4xl mx-auto">
           {/* Wizard Header */}
           <div className="mb-8">
               <h1 className="text-2xl font-bold text-gray-900">Create New Appraisal</h1>
               <div className="flex items-center gap-4 mt-4">
                   {[1, 2, 3, 4].map(i => (
                       <div key={i} className="flex items-center gap-2">
                           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                               step === i ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' :
                               step > i ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400'
                           }`}>
                               {step > i ? <CheckCircle size={16} /> : i}
                           </div>
                           {i < 4 && <div className={`w-12 h-1 rounded-full ${step > i ? 'bg-green-500' : 'bg-gray-100'}`} />}
                       </div>
                   ))}
               </div>
           </div>

           <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden min-h-[500px] flex flex-col">
               <div className="p-8 flex-1">
                   {step === 1 && (
                       <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                           <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                               <User className="text-purple-500" /> Select Employees
                           </h2>
                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                               {employees.map(emp => (
                                   <div 
                                     key={emp.id} 
                                     onClick={() => setSelectedEmployees(prev => 
                                         prev.includes(emp.id) ? prev.filter(id => id !== emp.id) : [...prev, emp.id]
                                     )}
                                     className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                                         selectedEmployees.includes(emp.id) 
                                         ? 'border-purple-500 bg-purple-50 shadow-md ring-1 ring-purple-500' 
                                         : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                                     }`}
                                   >
                                       <Avatar name={emp.name} size="md" className="border border-white shadow-sm" />
                                       <div>
                                           <p className="font-bold text-sm text-gray-900">{emp.name}</p>
                                           <p className="text-xs text-gray-500">{emp.position}</p>
                                       </div>
                                       {selectedEmployees.includes(emp.id) && <CheckCircle className="ml-auto text-purple-600" size={18} />}
                                   </div>
                               ))}
                           </div>
                           <p className="mt-4 text-sm text-gray-500">Selected: {selectedEmployees.length} employees</p>
                       </div>
                   )}

                   {step === 2 && (
                       <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                           <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                               <LayoutTemplate className="text-purple-500" /> Select Template
                           </h2>
                           <div className="space-y-3">
                               {MOCK_TEMPLATES.map(t => (
                                   <div 
                                     key={t.id}
                                     onClick={() => setSelectedTemplate(t.id)}
                                     className={`p-4 rounded-xl border cursor-pointer transition-all ${
                                         selectedTemplate === t.id
                                         ? 'border-purple-500 bg-purple-50 shadow-md ring-1 ring-purple-500' 
                                         : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                                     }`}
                                   >
                                       <div className="flex justify-between items-center">
                                           <h3 className="font-bold text-gray-900">{t.name}</h3>
                                           {selectedTemplate === t.id && <span className="text-xs font-bold bg-purple-200 text-purple-800 px-2 py-1 rounded">Selected</span>}
                                       </div>
                                       <p className="text-sm text-gray-500 mt-1">{t.description}</p>
                                   </div>
                               ))}
                           </div>
                       </div>
                   )}

                   {step === 3 && (
                       <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                           <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                               <Calendar className="text-purple-500" /> Review Period & Due Dates
                           </h2>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl">
                               <div className="space-y-4">
                                   <div>
                                       <label className="block text-sm font-medium text-gray-700 mb-1">Period Start Date</label>
                                       <input 
                                         type="date" 
                                         value={config.startDate}
                                         onChange={e => setConfig({...config, startDate: e.target.value})}
                                         className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-100 outline-none"
                                       />
                                   </div>
                                   <div>
                                       <label className="block text-sm font-medium text-gray-700 mb-1">Period End Date</label>
                                       <input 
                                         type="date" 
                                         value={config.endDate}
                                         onChange={e => setConfig({...config, endDate: e.target.value})}
                                         className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-100 outline-none"
                                       />
                                   </div>
                               </div>
                               <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Evaluation Due Date</label>
                                    <input 
                                         type="date" 
                                         value={config.dueDate}
                                         onChange={e => setConfig({...config, dueDate: e.target.value})}
                                         className="w-full px-4 py-2 border border-purple-200 bg-purple-50 rounded-lg focus:ring-2 focus:ring-purple-100 outline-none font-bold text-purple-900" 
                                     />
                                     <p className="text-xs text-gray-500 mt-2">
                                         This is the date by which all managers must submit their final evaluations.
                                     </p>
                               </div>
                           </div>
                       </div>
                   )}

                   {step === 4 && (
                       <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                           <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                               <CheckCircle className="text-green-500" /> Confirm & Launch
                           </h2>
                           
                           <div className="bg-gray-50 rounded-xl p-6 space-y-4 border border-gray-200">
                               <div className="flex justify-between border-b border-gray-200 pb-3">
                                   <span className="text-gray-500">Employees</span>
                                   <span className="font-bold text-gray-900">{selectedEmployees.length} Selected</span>
                               </div>
                               <div className="flex justify-between border-b border-gray-200 pb-3">
                                   <span className="text-gray-500">Template</span>
                                   <span className="font-bold text-gray-900">
                                       {MOCK_TEMPLATES.find(t => t.id === selectedTemplate)?.name || 'None'}
                                   </span>
                               </div>
                               <div className="flex justify-between border-b border-gray-200 pb-3">
                                   <span className="text-gray-500">Review Period</span>
                                   <span className="font-bold text-gray-900">{config.startDate} to {config.endDate}</span>
                               </div>
                               <div className="flex justify-between">
                                   <span className="text-gray-500">Due Date</span>
                                   <span className="font-bold text-purple-600">{config.dueDate}</span>
                               </div>
                           </div>

                           <div className="mt-6 p-4 bg-blue-50 text-blue-800 text-sm rounded-lg flex gap-3">
                               <div className="mt-0.5">ℹ️</div>
                               <p>
                                   Launching this appraisal cycle will send email notifications to all selected employees 
                                   and their direct supervisors immediately.
                               </p>
                           </div>
                       </div>
                   )}
               </div>

               {/* Footer Controls */}
               <div className="p-6 bg-gray-50/80 border-t border-gray-100 flex justify-between">
                   <button 
                     onClick={handleBack}
                     disabled={step === 1}
                     className={`px-6 py-2 rounded-lg font-medium ${step === 1 ? 'opacity-0' : 'text-gray-600 hover:bg-gray-200'}`}
                   >
                       Back
                   </button>
                   
                   {step < 4 ? (
                       <button 
                         onClick={handleNext}
                         disabled={(step === 1 && selectedEmployees.length === 0) || (step === 2 && !selectedTemplate)}
                         className="px-6 py-2 bg-gray-900 text-white rounded-lg font-bold hover:bg-gray-800 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                       >
                           Next Step <ChevronRight size={16} />
                       </button>
                   ) : (
                       <button 
                         onClick={handleCreate}
                         className="px-8 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold shadow-lg shadow-purple-900/20 hover:scale-105 transition-transform"
                       >
                           Launch Campaign
                       </button>
                   )}
               </div>
           </div>
       </div>
    </DashboardLayout>
  );
}
