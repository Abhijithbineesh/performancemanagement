'use client';

import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { 
    BarChart2, PieChart, Users, TrendingUp, Calendar, Download, 
    Shield, FileText as FileIcon, Clock, Briefcase, CheckCircle, AlertTriangle 
} from 'lucide-react';
import Avatar from '../components/Avatar';

export default function ReportingPage() {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { name: 'Overview', id: 'Overview' },
    { name: 'Employment History', id: 'Employment History' },
    { name: 'Security', id: 'Security' },
    { name: 'Documents', id: 'Documents' },
    { name: 'Integration', id: 'Integration' }
  ];

  return (
    <DashboardLayout>
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics & Reporting</h1>
          <p className="text-gray-500 text-sm mt-1">Deep dive into performance trends across the organization.</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 bg-white text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium">
               <Calendar size={16} /> 2025 (YTD)
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 shadow-sm text-sm font-medium">
               <Download size={16} /> Export All
           </button>
        </div>
      </div>

      {/* TABS */}
      <div className="mb-6 border-b border-gray-200">
          <div className="flex gap-6">
              {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 text-sm font-medium transition-colors relative ${
                        activeTab === tab.id 
                            ? 'text-purple-600 font-bold' 
                            : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                      {tab.name}
                      {activeTab === tab.id && (
                          <div className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-600 rounded-t-full"></div>
                      )}
                  </button>
              ))}
          </div>
      </div>

      {/* CONTENT AREA */}
      <div className="min-h-[500px]">
          {activeTab === 'Overview' && <OverviewTab />}
          {activeTab === 'Employment History' && <EmploymentHistoryTab />}
          {activeTab === 'Security' && <SecurityTab />}
          {activeTab === 'Documents' && <DocumentsTab />}
          {activeTab === 'Integration' && <IntegrationTab />}
      </div>

    </DashboardLayout>
  );
}

// ------------------------------------------------------------------
// TAB 1: OVERVIEW (Existing Logic)
// ------------------------------------------------------------------
function OverviewTab() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><BarChart2 size={24} /></div>
                    <div><p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Completion Rate</p><p className="text-2xl font-bold text-gray-900">87%</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-green-50 text-green-600 rounded-lg"><TrendingUp size={24} /></div>
                    <div><p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Avg. Score</p><p className="text-2xl font-bold text-gray-900">4.2 <span className="text-sm font-normal text-gray-400">/ 5.0</span></p></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><Users size={24} /></div>
                    <div><p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Participating</p><p className="text-2xl font-bold text-gray-900">142 Employees</p></div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80 flex flex-col items-center justify-center text-gray-400">
                    <p className="mb-2 font-medium">Score Distribution (Bell Curve)</p>
                    <div className="w-full h-40 bg-gray-50 rounded flex items-end justify-center gap-2 px-8">
                        <div className="w-8 h-10 bg-purple-200 rounded-t"></div>
                        <div className="w-8 h-20 bg-purple-300 rounded-t"></div>
                        <div className="w-8 h-32 bg-purple-500 rounded-t"></div>
                        <div className="w-8 h-24 bg-purple-300 rounded-t"></div>
                        <div className="w-8 h-12 bg-purple-200 rounded-t"></div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4">Reports Gallery</h3>
                    <div className="space-y-3">
                        {['Appraisal Score Report', 'Past Due Report', 'Goal Alignment Audit', 'High Performer List', 'Calibration export'].map((rep) => (
                            <div key={rep} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer group transition-colors border border-transparent hover:border-gray-100">
                                <div className="flex items-center gap-3">
                                    <FileIcon size={18} className="text-gray-400 group-hover:text-purple-600" />
                                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{rep}</span>
                                </div>
                                <span className="text-xs text-purple-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">Run Now</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

// ------------------------------------------------------------------
// TAB 2: EMPLOYMENT HISTORY
// ------------------------------------------------------------------
function EmploymentHistoryTab() {
    const history = [
        { date: 'Nov 2023', event: 'Role Change', detail: 'Promoted to Senior Manager', user: 'System' },
        { date: 'Jan 2023', event: 'Department Transfer', detail: 'Moved from Sales to Operations', user: 'Admin' },
        { date: 'Aug 2022', event: 'Hired', detail: 'Joined as Sales Manager', user: 'Recruitment' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h3 className="tex-lg font-bold text-gray-900 mb-6">Employment Timeline</h3>
            <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {history.map((h, i) => (
                    <div key={i} className="relative flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 border-4 border-white flex items-center justify-center shadow-sm z-10 shrink-0">
                            <Briefcase size={16} />
                        </div>
                        <div className="pt-2">
                            <p className="text-sm font-bold text-gray-900">{h.event}</p>
                            <p className="text-sm text-gray-600 mt-1">{h.detail}</p>
                            <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                                <span className="flex items-center gap-1"><Clock size={12}/> {h.date}</span>
                                <span>•</span>
                                <span>By {h.user}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// ------------------------------------------------------------------
// TAB 3: SECURITY
// ------------------------------------------------------------------
function SecurityTab() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2">
                     <Shield size={18} className="text-green-600"/> Security & Access Log
                 </h3>
                 <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-medium">System Secure</span>
             </div>
             <table className="w-full text-sm text-left">
                 <thead className="bg-gray-50 text-gray-500 font-medium">
                     <tr>
                         <th className="px-6 py-3">Timestamp</th>
                         <th className="px-6 py-3">Event</th>
                         <th className="px-6 py-3">IP Address</th>
                         <th className="px-6 py-3">Status</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                     {[1,2,3,4,5].map((_, i) => (
                         <tr key={i} className="hover:bg-gray-50">
                             <td className="px-6 py-3 text-gray-600">2023-11-20 14:32:{10 + i}</td>
                             <td className="px-6 py-3 font-medium text-gray-900">User Login</td>
                             <td className="px-6 py-3 text-gray-500 font-mono text-xs">192.168.1.{100 + i}</td>
                             <td className="px-6 py-3"><span className="text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded border border-green-100">Success</span></td>
                         </tr>
                     ))}
                     <tr>
                         <td className="px-6 py-3 text-gray-600">2023-11-19 09:12:44</td>
                         <td className="px-6 py-3 font-medium text-gray-900">Passive Session Timeout</td>
                         <td className="px-6 py-3 text-gray-500 font-mono text-xs">192.168.1.100</td>
                         <td className="px-6 py-3"><span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded border border-gray-200">Logged Out</span></td>
                     </tr>
                 </tbody>
             </table>
        </div>
    )
}

// ------------------------------------------------------------------
// TAB 4: DOCUMENTS
// ------------------------------------------------------------------
function DocumentsTab() {
    const docs = ['Offer Letter.pdf', 'NDA_Signed.pdf', 'Employee_Handbook_v2.pdf', 'Q3_Performance_Review.pdf', 'Code_of_Conduct.pdf'];
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Employee Documents Repository</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {docs.map((doc, i) => (
                    <div key={i} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer group flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 bg-red-50 text-red-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <FileIcon size={24} />
                        </div>
                        <p className="text-sm font-medium text-gray-700 break-words w-full">{doc}</p>
                        <span className="text-xs text-gray-400">Added Nov {10+i}, 2023</span>
                    </div>
                ))}
                <div className="p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-purple-600 h-full min-h-[140px]">
                    <Download size={24} />
                    <span className="text-sm font-medium">Upload New</span>
                </div>
            </div>
        </div>
    )
}

// ------------------------------------------------------------------
// TAB 5: INTEGRATION
// ------------------------------------------------------------------
function IntegrationTab() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-6">System Integrations Status</h3>
            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center shadow-sm">
                            <span className="font-bold text-blue-600">WD</span>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">Workday HRIS</p>
                            <p className="text-xs text-gray-500">Syncs daily at 00:00 UTC</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-green-600 text-sm font-medium bg-green-100 px-3 py-1 rounded-full">
                        <CheckCircle size={14} /> Connected
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center shadow-sm">
                            <span className="font-bold text-sky-600">SL</span>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">Slack Notifications</p>
                            <p className="text-xs text-gray-500">Real-time alerts enabled</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-green-600 text-sm font-medium bg-green-100 px-3 py-1 rounded-full">
                        <CheckCircle size={14} /> Active
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center shadow-sm">
                            <span className="font-bold text-orange-600">JIRA</span>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">Jira Project Tracking</p>
                            <p className="text-xs text-gray-500">Syncs hourly</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-amber-600 text-sm font-medium bg-amber-100 px-3 py-1 rounded-full">
                        <AlertTriangle size={14} /> Token Expiring
                    </div>
                </div>
            </div>
        </div>
    )
}
