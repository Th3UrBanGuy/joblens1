import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LearningResourcesPage = () => {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data } = await axios.get('/api/learning-resources');
        setResources(data);
      } catch (error) {
        console.error('Failed to fetch learning resources', error);
      }
    };

    fetchResources();
  }, []);

  return (
    <div className="flex-1 p-6 lg:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-3">
          <h1 className="text-neutral-800 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Explore Learning Resources</h1>
          <p className="text-neutral-300 text-base font-normal leading-normal">Find courses and articles to build your skills.</p>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {resources.map(resource => (
            <div key={resource.id} className="flex flex-col overflow-hidden rounded-xl border border-neutral-100/10 dark:border-white/10 bg-white dark:bg-[#192635] shadow-sm transition-shadow hover:shadow-lg">
              <div className="flex flex-1 flex-col p-4">
                <p className="text-sm font-medium text-neutral-300">{resource.platform}</p>
                <h3 className="mt-1 text-lg font-bold text-neutral-800 dark:text-white">{resource.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {resource.relatedskills.map(skill => (
                    <span key={skill} className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">{skill}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="rounded-md bg-green-500/10 px-2.5 py-1 text-xs font-bold text-green-500">{resource.costindicator}</span>
                  <a href={resource.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1.5 text-sm font-bold text-primary">
                    View Details
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearningResourcesPage;
