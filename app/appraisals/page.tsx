'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '../context/store';
import DashboardLayout from '../components/DashboardLayout';
import Avatar from '../components/Avatar';
import { Search, Filter, MoreVertical, Download, ChevronDown, CheckSquare, Square } from 'lucide-react';
import { User, Appraisal } from '../lib/types';

export default function AppraisalsListPage() {
  const { appraisals, users, currentUser } = useApp();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Permission Logic
  const isManager = currentUser?.role === 'supervisor' || currentUser?.role === 'admin';
  
  const relevantAppraisals = appraisals.filter(app => {
     if (isManager) {
         return true; // Manager/Admin sees all
     }
     return app.employeeId === currentUser?.id;
  });

  const filteredAppraisals = relevantAppraisals.filter(app => {
      const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
      const emp = users.find(u => u.id === app.employeeId);
      const matchesSearch = emp?.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            app.templateName?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
  });

  const toggleSelection = (id: string) => {
      const newSet = new Set(selectedIds);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      setSelectedIds(newSet);
  };

  const toggleAll = () => {
      if (selectedIds.size === filteredAppraisals.length) {
          setSelectedIds(new Set());
      } else {
          setSelectedIds(new Set(filteredAppraisals.map(a => a.id)));
      }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        {/* Header & Actions */}
        <div className="flex justify-between items-end">
           <div>
              <h1 className="text-2xl font-bold text-gray-900">Appraisals</h1>
              <p className="text-gray-500 text-sm mt-1">Manage performance reviews across your team.</p>
           </div>
           <div className="flex gap-3">
               <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 shadow-sm text-sm font-medium">
                   <Download size={16} />
                   Export
               </button>

               <Link href="/appraisals/new" className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 shadow-sm text-sm font-medium">
                   + New Appraisal
               </Link>
           </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
           <div className="flex items-center gap-4 w-full md:w-auto">
               {/* Search */}
               <div className="relative group">
                   <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                   <input 
                     type="text" 
                     placeholder="Search employee or template..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm w-64 focus:ring-2 focus:ring-pink-100 focus:border-pink-300 outline-none transition-all"
                   />
               </div>

               {/* Status Filter */}
               <div className="relative">
                   <select 
                     value={filterStatus}
                     onChange={(e) => setFilterStatus(e.target.value)}
                     className="appearance-none pl-4 pr-10 py-2 rounded-lg border border-gray-200 text-sm bg-gray-50 hover:bg-white focus:ring-2 focus:ring-pink-100 outline-none cursor-pointer"
                   >
                       <option value="All">All Statuses</option>
                       <option value="Draft">Draft</option>
                       <option value="Ready to Evaluate">Ready to Evaluate</option>
                       <option value="Finalized">Finalized</option>
                       <option value="Overdue">Overdue</option>
                   </select>
                   <ChevronDown className="absolute right-3 top-3 text-gray-400 w-3 h-3 pointer-events-none" />
               </div>

               {/* Department Filter (Mock) */}
               <div className="relative">
                   <select className="appearance-none pl-4 pr-10 py-2 rounded-lg border border-gray-200 text-sm bg-gray-50 hover:bg-white focus:ring-2 focus:ring-pink-100 outline-none cursor-pointer">
                       <option>All Departments</option>
                       <option>Engineering</option>
                       <option>Product</option>
                       <option>Sales</option>
                   </select>
                   <ChevronDown className="absolute right-3 top-3 text-gray-400 w-3 h-3 pointer-events-none" />
               </div>
           </div>
           
           <div className="text-sm text-gray-500 font-medium">
               Showing {filteredAppraisals.length} results
           </div>
        </div>

        {/* Data Grid */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase text-xs font-semibold">
                    <tr>
                        <th className="px-6 py-4 w-12">
                            <button onClick={toggleAll} className="text-gray-400 hover:text-gray-600">
                                {selectedIds.size > 0 && selectedIds.size === filteredAppraisals.length ? <CheckSquare size={18} /> : <Square size={18} />}
                            </button>
                        </th>
                        <th className="px-6 py-4">Employee</th>
                        <th className="px-6 py-4">Template Name</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Due Date</th>
                        <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {filteredAppraisals.length === 0 ? (
                         <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-400">No appraisals found matching your filters.</td></tr>
                    ) : (
                        filteredAppraisals.map(app => {
                            const emp = users.find(u => u.id === app.employeeId);
                            const isSelected = selectedIds.has(app.id);
                            return (
                                <tr key={app.id} className={`group hover:bg-pink-50/10 transition-colors ${isSelected ? 'bg-pink-50/20' : ''}`}>
                                    <td className="px-6 py-4">
                                        <button onClick={() => toggleSelection(app.id)} className={`${isSelected ? 'text-pink-600' : 'text-gray-300 group-hover:text-gray-400'}`}>
                                            {isSelected ? <CheckSquare size={18} /> : <Square size={18} />}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <Avatar name={emp?.name || 'User'} size="sm" className="bg-pink-100 text-pink-700 border-white shadow-sm" />
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{emp?.name}</p>
                                                <p className="text-xs text-gray-500">{emp?.department}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {app.templateName || 'General Review'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <StatusBadge status={app.status} />
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                                        {app.dueDate}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                         <Link 
                                           href={`/appraisals/${app.id}`}
                                           className="inline-flex items-center px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-pink-600 transition-colors"
                                         >
                                             Manage
                                         </Link>
                                    </td>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        'Draft': 'bg-yellow-100 text-yellow-800 border-yellow-200',
        'Ready to Evaluate': 'bg-blue-100 text-blue-800 border-blue-200',
        'Finalized': 'bg-green-100 text-green-800 border-green-200',
        'Overdue': 'bg-red-100 text-red-800 border-red-200',
    };
    
    const defaultStyle = 'bg-gray-100 text-gray-800 border-gray-200';

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || defaultStyle}`}>
            {status}
        </span>
    );
}
