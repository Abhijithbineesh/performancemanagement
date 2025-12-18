'use client';

import DashboardLayout from '../components/DashboardLayout';
import { FileText, Upload, Folder, Search } from 'lucide-react';

export default function DocumentsPage() {
  const documents = [
    { name: '2025 Employee Handbook.pdf', type: 'Policy', date: '2025-01-10', size: '2.4 MB' },
    { name: 'Performance Review Guidelines.pdf', type: 'Guide', date: '2024-11-15', size: '1.1 MB' },
    { name: 'Mary_Corrigan_Offer_Letter.pdf', type: 'Contract', date: '2014-08-01', size: '0.5 MB' },
    { name: 'Q4_Sales_Commission_Plan.docx', type: 'Compensation', date: '2025-10-01', size: '0.8 MB' },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
          <p className="text-gray-500 text-sm mt-1">Central repository for all employee and HR files.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg font-bold shadow-sm hover:bg-purple-700 transition-colors">
            <Upload size={18} /> Upload
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6 space-x-6">
         {['Overview', 'Employment History', 'Security', 'Documents', 'Integration'].map(tab => (
             <button key={tab} className={`pb-3 text-sm font-medium ${tab === 'Documents' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-700'}`}>
                 {tab}
             </button>
         ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         {/* Toolbar */}
         <div className="p-4 border-b border-gray-100 flex gap-4 bg-gray-50/50">
             <div className="relative flex-1">
                 <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                 <input 
                   type="text" 
                   placeholder="Search documents..." 
                   className="pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm w-full focus:ring-2 focus:ring-purple-100 outline-none"
                 />
             </div>
             <select className="px-4 py-2 rounded-lg border border-gray-200 text-sm bg-white text-gray-600 outline-none">
                 <option>All Types</option>
                 <option>Contracts</option>
                 <option>Reviews</option>
             </select>
         </div>

         {/* File List */}
         <table className="w-full text-left">
             <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase">
                 <tr>
                     <th className="px-6 py-4">Name</th>
                     <th className="px-6 py-4">Type</th>
                     <th className="px-6 py-4">Date Uploaded</th>
                     <th className="px-6 py-4 text-right">Size</th>
                     <th className="px-6 py-4"></th>
                 </tr>
             </thead>
             <tbody className="divide-y divide-gray-100">
                 {documents.map((doc, i) => (
                     <tr key={i} className="hover:bg-gray-50 transition-colors group cursor-pointer">
                         <td className="px-6 py-4 flex items-center gap-3">
                             <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                 <FileText size={16} />
                             </div>
                             <span className="font-medium text-gray-900 group-hover:text-purple-700">{doc.name}</span>
                         </td>
                         <td className="px-6 py-4 text-sm text-gray-500">
                             <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-600">{doc.type}</span>
                         </td>
                         <td className="px-6 py-4 text-sm text-gray-500">{doc.date}</td>
                         <td className="px-6 py-4 text-right text-sm text-gray-400 font-mono">{doc.size}</td>
                         <td className="px-6 py-4 text-right">
                             <button className="text-gray-300 hover:text-gray-600">
                                 <Folder size={18} />
                             </button>
                         </td>
                     </tr>
                 ))}
             </tbody>
         </table>
         
         <div className="p-8 border-t border-gray-100 border-dashed m-4 rounded-xl bg-gray-50 flex flex-col items-center justify-center text-gray-400">
             <Upload size={32} className="mb-2 opacity-50" />
             <p className="text-sm">Drag and drop files here to upload</p>
         </div>
      </div>
    </DashboardLayout>
  );
}
