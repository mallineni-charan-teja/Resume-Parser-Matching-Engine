import { Users, Briefcase, FileText, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
    <div className="p-4 bg-primary/10 rounded-full mr-4">
      <Icon className="text-primary" size={24} />
    </div>
    <div>
      <h3 className="text-sm font-medium text-gray-500 mb-1">{title}</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        {trend && (
          <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center">
            <TrendingUp size={12} className="mr-1" />
            {trend}
          </span>
        )}
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Candidates" value="1,248" icon={Users} trend="+12%" />
        <StatCard title="Active Jobs" value="34" icon={Briefcase} trend="+3%" />
        <StatCard title="Resumes Parsed" value="8,942" icon={FileText} trend="+24%" />
        <StatCard title="Successful Hires" value="156" icon={TrendingUp} trend="+8%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Candidates</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 px-4 text-sm font-medium text-gray-500">Name</th>
                  <th className="py-3 px-4 text-sm font-medium text-gray-500">Applied Role</th>
                  <th className="py-3 px-4 text-sm font-medium text-gray-500">Match Score</th>
                  <th className="py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Alice Smith', role: 'Frontend Developer', score: 92, date: 'Oct 24, 2023' },
                  { name: 'Bob Johnson', role: 'Backend Engineer', score: 88, date: 'Oct 23, 2023' },
                  { name: 'Charlie Davis', role: 'UI/UX Designer', score: 75, date: 'Oct 22, 2023' },
                  { name: 'Diana Evans', role: 'Product Manager', score: 95, date: 'Oct 21, 2023' },
                ].map((candidate, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-900 font-medium">{candidate.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{candidate.role}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${candidate.score >= 90 ? 'bg-green-500' : candidate.score >= 80 ? 'bg-blue-500' : 'bg-yellow-500'}`} 
                            style={{ width: `${candidate.score}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{candidate.score}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{candidate.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Active Jobs</h3>
          <div className="space-y-4">
            {[
              { title: 'Frontend Developer', candidates: 45 },
              { title: 'Backend Engineer', candidates: 32 },
              { title: 'Data Scientist', candidates: 18 },
              { title: 'DevOps Engineer', candidates: 12 },
            ].map((job, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all cursor-pointer">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">{job.title}</h4>
                  <p className="text-xs text-gray-500">{job.candidates} new candidates</p>
                </div>
                <div className="bg-primary/10 text-primary p-2 rounded-lg">
                  <Briefcase size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
