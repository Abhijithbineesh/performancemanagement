'use client';

import { useApp } from '../../context/store';
import DashboardLayout from '../../components/DashboardLayout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BadgeCheck, Clock, FileText, AlertTriangle, Download, Trash2, Edit } from 'lucide-react';
import Link from 'next/link';

export default function AdminPerformancePage() {
  const { appraisals, users } = useApp();

  // 1. Stats Calculation
  const stats = {
      active: appraisals.filter(a => a.status !== 'Finalized').length,
      finalized: appraisals.filter(a => a.status === 'Finalized').length,
      overdue: appraisals.filter(a => a.status === 'Overdue').length,
      signaturesPending: appraisals.filter(a => a.status === 'Ready to Evaluate').length // Approximation
  };

  // 2. Chart Data
  const pieData = [
      { name: 'Active', value: stats.active, color: '#3b82f6' },
      { name: 'Finalized', value: stats.finalized, color: '#10b981' },
      { name: 'Overdue', value: stats.overdue, color: '#ef4444' },
  ];

  const templateDistribution = appraisals.reduce((acc, curr) => {
      acc[curr.templateName] = (acc[curr.templateName] || 0) + 1;
      return acc;
  }, {} as Record<string, number>);

  const barData = Object.keys(templateDistribution).map(key => ({
      name: key,
      count: templateDistribution[key]
  }));

  return (
    <DashboardLayout>
      <div className="space-y-8">
          {/* Header */}
          <div className="flex justify-between items-center">
              <div>
                  <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                  <p className="text-gray-500">Company-wide performance overview.</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg font-bold shadow-md hover:bg-pink-700">
                  <Download size={16} /> Export Master Report
              </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard label="Active Reviews" value={stats.active} icon={<FileText className="text-blue-500" />} />
              <StatCard label="Finalized" value={stats.finalized} icon={<BadgeCheck className="text-green-500" />} />
              <StatCard label="Overdue" value={stats.overdue} icon={<AlertTriangle className="text-red-500" />} />
              <StatCard label="Signatures Pending" value={stats.signaturesPending} icon={<Clock className="text-orange-500" />} />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-800 mb-6">Review Status Distribution</h3>
                  <div className="h-[300px] flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                              <Pie 
                                data={pieData} 
                                cx="50%" 
                                cy="50%" 
                                innerRadius={60} 
                                outerRadius={80} 
                                paddingAngle={5} 
                                dataKey="value"
                              >
                                  {pieData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                              </Pie>
                              <Tooltip />
                          </PieChart>
                      </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-4">
                      {pieData.map(d => (
                          <div key={d.name} className="flex items-center gap-2 text-sm">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color}} />
                              <span className="text-gray-600">{d.name} ({d.value})</span>
                          </div>
                      ))}
                  </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-800 mb-6">Appraisals by Template</h3>
                  <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={barData} layout="vertical">
                              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                              <XAxis type="number" hide />
                              <YAxis dataKey="name" type="category" width={150} tick={{fontSize: 12}} />
                              <Tooltip />
                              <Bar dataKey="count" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
                          </BarChart>
                      </ResponsiveContainer>
                  </div>
              </div>
          </div>

          {/* Master List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <h3 className="font-bold text-gray-800">Master Record</h3>
                  <div className="flex gap-2">
                       <button className="text-xs font-semibold text-red-600 border border-red-200 bg-red-50 px-3 py-1 rounded hover:bg-red-100">Delete Selected</button>
                       <button className="text-xs font-semibold text-gray-600 border border-gray-200 bg-white px-3 py-1 rounded hover:bg-gray-50">Bulk Remind</button>
                  </div>
              </div>
              <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                      <tr>
                          <th className="px-6 py-4">Employee</th>
                          <th className="px-6 py-4">Supervisor</th>
                          <th className="px-6 py-4">Type</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                      {appraisals.map(app => {
                          const emp = users.find(u => u.id === app.employeeId);
                          const mgr = users.find(u => u.id === app.managerId);
                          return (
                              <tr key={app.id} className="hover:bg-gray-50">
                                  <td className="px-6 py-4 font-medium text-gray-900">{emp?.name}</td>
                                  <td className="px-6 py-4 text-gray-500">{mgr?.name}</td>
                                  <td className="px-6 py-4 text-gray-500">{app.templateName}</td>
                                  <td className="px-6 py-4">
                                      <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                                          app.status === 'Finalized' ? 'bg-green-100 text-green-700' :
                                          app.status === 'Overdue' ? 'bg-red-100 text-red-700' :
                                          'bg-blue-100 text-blue-700'
                                      }`}>
                                          {app.status}
                                      </span>
                                  </td>
                                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16} /></button>
                                      <button className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                                  </td>
                              </tr>
                          )
                      })}
                  </tbody>
              </table>
          </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({ label, value, icon }: { label: string, value: number, icon: React.ReactNode }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">{label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-full border border-gray-100">
                {icon}
            </div>
        </div>
    )
}
