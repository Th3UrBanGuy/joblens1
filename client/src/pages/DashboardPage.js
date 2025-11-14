import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const DashboardPage = () => {
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [recommendedResources, setRecommendedResources] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const jobsRes = await axios.get('/api/recommendations/jobs');
        const resourcesRes = await axios.get('/api/recommendations/learning-resources');
        setRecommendedJobs(jobsRes.data);
        setRecommendedResources(resourcesRes.data);
      } catch (error) {
        console.error('Failed to fetch recommendations', error);
      }
    };

    fetchRecommendations();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Profile Completion Card */}
        <div className="p-6 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
          {/* ... */}
        </div>

        {/* Recommended Jobs Card */}
        <div className="p-6 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-text-light-primary dark:text-text-dark-primary text-xl font-bold">Recommended Jobs</h2>
            <a className="text-primary text-sm font-medium hover:underline" href="/jobs">View All</a>
          </div>
          <div className="flex flex-col gap-4">
            {recommendedJobs.map(job => (
              <div key={job._id} className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-lg border border-border-light dark:border-border-dark">
                <div className="flex-grow text-center sm:text-left">
                  <p className="text-text-light-primary dark:text-text-dark-primary font-semibold">{job.jobTitle}</p>
                  <p className="text-text-light-secondary dark:text-text-dark-secondary text-sm">{job.company} • {job.location}</p>
                </div>
                <button className="w-full sm:w-auto flex-shrink-0 flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary/20 text-primary text-sm font-medium leading-normal hover:bg-primary/30">
                  <span className="truncate">View Job</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        {/* Recommended Learning Card */}
        <div className="p-6 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-text-light-primary dark:text-text-dark-primary text-xl font-bold">Learning Hub</h2>
            <a className="text-primary text-sm font-medium hover:underline" href="/learning-resources">See All</a>
          </div>
          <div className="flex flex-col gap-4">
            {recommendedResources.map(resource => (
              <div key={resource._id} className="flex items-center gap-4">
                <div>
                  <p className="text-xs text-primary font-semibold">COURSE</p>
                  <p className="text-text-light-primary dark:text-text-dark-primary font-medium text-sm">{resource.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
