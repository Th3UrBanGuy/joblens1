import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const JobSearchPage = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await axios.get('/api/jobs');
        setJobs(data);
      } catch (error) {
        console.error('Failed to fetch jobs', error);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
      {/* Left Column: Filters */}
      <aside className="lg:col-span-4 xl:col-span-3">
        {/* ... filter content */}
      </aside>

      {/* Right Column: Job Listings */}
      <div className="lg:col-span-8 xl:col-span-9">
        <div className="space-y-4">
          {jobs.map(job => (
            <div key={job.id} className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-text-primary-dark">{job.jobtitle}</h3>
                      <p className="text-sm text-slate-600 dark:text-text-secondary-dark">{job.company} • {job.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center flex-wrap gap-2 mt-3">
                    <span className="text-xs font-medium bg-slate-200 dark:bg-border-dark text-slate-700 dark:text-text-secondary-dark py-1 px-2.5 rounded-full">{job.jobtype}</span>
                    <span className="text-xs font-medium bg-slate-200 dark:bg-border-dark text-slate-700 dark:text-text-secondary-dark py-1 px-2.5 rounded-full">{job.recommendedexperiencelevel}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 pt-4 border-t border-slate-200 dark:border-border-dark gap-2">
                <Link to={`/jobs/${job.id}`} className="h-9 px-4 flex items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary text-sm font-medium">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobSearchPage;
