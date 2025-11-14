import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const JobDetailsPage = () => {
  const [job, setJob] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await axios.get(`/api/jobs/${id}`);
        setJob(data);
      } catch (error) {
        console.error('Failed to fetch job', error);
      }
    };

    fetchJob();
  }, [id]);

  if (!job) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
      <div className="lg:col-span-2 space-y-8">
        <div className="space-y-4">
          <p className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] text-gray-900 dark:text-white min-w-72">{job.jobtitle}</p>
          <div className="flex items-center gap-4">
            <p className="text-gray-700 dark:text-gray-300 text-base font-medium leading-normal flex-1 truncate">{job.company} - {job.location}</p>
          </div>
          <div className="flex gap-2 pt-2 flex-wrap">
            <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/10 dark:bg-primary/20 text-primary dark:text-sky-300 px-3">
              <p className="text-sm font-medium leading-normal">{job.jobtype}</p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="prose prose-gray dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
            <p>{job.description}</p>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Required Skills</h3>
          <div className="flex flex-wrap gap-3">
            {job.requiredskills.map(skill => (
              <div key={skill} className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-gray-100 dark:bg-gray-800 pl-3 pr-3">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <aside className="space-y-8">
        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50 space-y-4">
          <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em]">Apply Now</button>
        </div>
      </aside>
    </div>
  );
};

export default JobDetailsPage;
