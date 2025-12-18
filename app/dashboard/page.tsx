'use client';

import { useApp } from '../context/store';
import DashboardLayout from '../components/DashboardLayout';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    BarChart, Bar, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import Avatar from '../components/Avatar';
import { Appraisal } from '../lib/types';

export default function DashboardPage() {
  const { currentUser } = useApp();

  return (
    <DashboardLayout>
       <div className="space-y-6">
           {/* Row 1: Key Metrics (3 cols) */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatusChartWidget />
                <DepartmentProgressWidget />
                <CompetencyRadarWidget />
           </div>

           {/* Row 2: Main Grid & Side Widgets */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content Area (2 Cols) */}
              <div className="lg:col-span-2 space-y-6">
                 <PerformanceTrendWidget />
                 <CurrentAppraisalsGrid />
              </div>

              {/* Right Sidebar (1 Col) */}
              <div className="space-y-6">
                 <OutstandingFeedbackWidget />
                 <OverdueWidget />
              </div>
           </div>
       </div>
    </DashboardLayout>
  );
}

// WIDGET 1: Appraisal Status Overview (Area Chart)
const STATUS_DATA = [
    { name: 'Jan', active: 10, finalized: 5 },
    { name: 'Feb', active: 15, finalized: 8 },
    { name: 'Mar', active: 20, finalized: 12 },
    { name: 'Apr', active: 25, finalized: 20 },
    { name: 'May', active: 30, finalized: 28 },
    { name: 'Jun', active: 45, finalized: 35 },
];

function StatusChartWidget() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
             <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 font-extrabold text-lg mb-4 tracking-tight">Review Progress</h3>
             <div className="h-[200px] w-full mt-auto">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={STATUS_DATA}>
                        <defs>
                            <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                        <Tooltip />
                        <Area type="monotone" dataKey="active" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorActive)" />
                        <Area type="monotone" dataKey="finalized" stroke="#10b981" fill="transparent" />
                    </AreaChart>
                </ResponsiveContainer>
             </div>
        </div>
    );
}

// WIDGET 2: Department Completion (Bar Chart)
const DEPT_DATA = [
    { name: 'Talent', completion: 85 },
    { name: 'Payroll', completion: 60 },
    { name: 'Ops', completion: 92 },
    { name: 'HR', completion: 100 },
];

function DepartmentProgressWidget() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
             <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 font-extrabold text-lg mb-4 tracking-tight">Dept. Completion %</h3>
             <div className="h-[200px] w-full mt-auto">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DEPT_DATA} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f5f5f5" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={40} tick={{fontSize: 11}} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{fill: 'transparent'}} />
                        <Bar dataKey="completion" fill="#ec4899" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
             </div>
        </div>
    );
}

// WIDGET 3: Competency Radar (Radar Chart)
const RADAR_DATA = [
    { subject: 'Leadership', A: 120, fullMark: 150 },
    { subject: 'Excel', A: 98, fullMark: 150 },
    { subject: 'Policy', A: 86, fullMark: 150 },
    { subject: 'Team', A: 99, fullMark: 150 },
    { subject: 'Compliance', A: 85, fullMark: 150 },
];

function CompetencyRadarWidget() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
             <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 font-extrabold text-lg mb-4 tracking-tight">Org Competency Heatmap</h3>
             <div className="h-[200px] w-full mt-auto">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                        <PolarGrid stroke="#e5e7eb" />
                        <PolarAngleAxis dataKey="subject" tick={{fontSize: 9, fill: '#6b7280'}} />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} hide />
                        <Radar name="Org Avg" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                    </RadarChart>
                </ResponsiveContainer>
             </div>
        </div>
    );
}

// WIDGET 4: Performance Trend (Composed)
const TREND_DATA = [
    { name: 'Q1', score: 3.2, goal: 3.0 },
    { name: 'Q2', score: 3.5, goal: 3.2 },
    { name: 'Q3', score: 4.1, goal: 3.5 },
    { name: 'Q4', score: 4.4, goal: 3.8 },
];

function PerformanceTrendWidget() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <div className="mb-6 flex justify-between items-center">
                <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 font-extrabold text-lg tracking-tight">Annual Performance Trend</h3>
                <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded font-bold">+12% YoY</span>
             </div>
             <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={TREND_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis domain={[0, 5]} axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4}} />
                        <Line type="step" dataKey="goal" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                </ResponsiveContainer>
             </div>
        </div>
    );
}

// WIDGET 5: Current Appraisals (Grid) - Reuse from before
function CurrentAppraisalsGrid() {
    const { appraisals, users, currentUser } = useApp();
    const activeAppraisals = appraisals.filter(a => {
        if (a.status === 'Finalized') return false;
        if (currentUser?.role === 'user') return a.employeeId === currentUser.id;
        return true; 
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 font-extrabold text-lg tracking-tight">Current Appraisals</h3>
               <button className="text-xs px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">View All</button>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 border-b border-gray-100">
                        <tr>
                            <th className="px-4 py-3 font-medium">Employee</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {activeAppraisals.length === 0 && <tr><td colSpan={2} className="p-4 text-center text-gray-400">No active appraisals</td></tr>}
                        {activeAppraisals.slice(0, 5).map(app => {
                            const emp = users.find(u => u.id === app.employeeId);
                            return (
                                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 text-gray-900 font-medium flex items-center gap-2">
                                        <Avatar name={emp?.name || 'User'} size="xs" className="bg-blue-100 text-blue-700 border-white" />
                                        {emp?.name}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                                            app.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' : 
                                            app.status === 'Ready to Evaluate' ? 'bg-blue-100 text-blue-800' :
                                            'bg-gray-100 text-gray-600'
                                        }`}>
                                            {app.status}
                                        </span>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

// WIDGET 6: Outstanding Feedback
function OutstandingFeedbackWidget() {
    const milestones = [
        { employee: 'Abby Locken', supervisor: 'Patricia Dopson', date: 'Nov 11' },
        { employee: 'S. Abreumm', supervisor: 'Ace Neilson', date: 'Nov 14' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 font-extrabold text-lg mb-4 tracking-tight">Feedback Queue</h3>
             <div className="space-y-3">
                 {milestones.map((m, i) => (
                     <div key={i} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                         <div>
                             <p className="font-medium text-gray-900">{m.employee}</p>
                             <p className="text-xs text-gray-500">Sup: {m.supervisor}</p>
                         </div>
                         <span className="text-xs text-gray-400 font-mono">{m.date}</span>
                     </div>
                 ))}
             </div>
        </div>
    );
}

// WIDGET 7: Overdue
function OverdueWidget() {
   const demoOverdue = [
       { name: 'Joe Pickle', due: 'Nov 30' },
       { name: 'Araceli A.', due: 'Dec 09' }
   ];

   return (
       <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600 font-extrabold text-lg mb-4 flex items-center gap-2 tracking-tight">
                Action Required
                <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs animate-pulse">2</span>
            </h3>
            <div className="space-y-3">
                {demoOverdue.map((od, i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-red-50/50 rounded-lg border border-red-100">
                        <p className="text-sm font-semibold text-gray-900">{od.name}</p>
                        <p className="text-xs text-red-600 font-bold">{od.due}</p>
                    </div>
                ))}
            </div>
       </div>
   );
}
