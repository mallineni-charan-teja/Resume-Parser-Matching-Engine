import { useState } from 'react';
import { Plus, Search, MapPin, DollarSign, Clock, Users } from 'lucide-react';

const Jobs = () => {
  const [showModal, setShowModal] = useState(false);

  const jobs = [
    { id: 1, title: 'Senior React Developer', location: 'Remote', salary: '$120k - $150k', type: 'Full-time', candidates: 45, postedAt: '2 days ago' },
    { id: 2, title: 'Backend Node.js Engineer', location: 'New York, NY', salary: '$130k - $160k', type: 'Full-time', candidates: 32, postedAt: '5 days ago' },
    { id: 3, title: 'UI/UX Designer', location: 'San Francisco, CA', salary: '$100k - $130k', type: 'Contract', candidates: 28, postedAt: '1 week ago' },
    { id: 4, title: 'DevOps Engineer', location: 'Remote', salary: '$140k - $170k', type: 'Full-time', candidates: 15, postedAt: '2 weeks ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
            placeholder="Search job postings..."
          />
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus size={20} />
          Create New Job
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-primary/30 transition-all hover:shadow-md group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">{job.title}</h3>
                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                  <MapPin size={14} /> {job.location}
                </p>
              </div>
              <span className="bg-primary/10 text-primary text-xs font-semibold px-2.5 py-0.5 rounded-full">
                {job.type}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <DollarSign size={16} className="text-gray-400" />
                {job.salary}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users size={16} className="text-gray-400" />
                {job.candidates} candidates
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock size={14} />
                Posted {job.postedAt}
              </div>
              <button className="text-sm font-medium text-primary hover:text-primary/80">
                View Details &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal - placeholder for job creation */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-lg w-full">
            <h2 className="text-xl font-bold mb-4">Create Job Posting</h2>
            <p className="text-gray-500 mb-6">Form fields would go here...</p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
                Save Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
