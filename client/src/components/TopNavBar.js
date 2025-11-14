import React from 'react';

const TopNavBar = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark px-10 py-3 bg-card-light dark:bg-card-dark">
      <div className="flex min-w-72 flex-col">
        <h1 className="text-text-light-primary dark:text-text-dark-primary text-2xl font-bold leading-tight">Welcome back, Jordan!</h1>
        <p className="text-text-light-secondary dark:text-text-dark-secondary text-base font-normal leading-normal">Here's a snapshot of your career journey.</p>
      </div>
      <div className="flex flex-1 justify-end gap-4 items-center">
        <label className="relative flex flex-col w-full max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-light-secondary dark:text-text-dark-secondary">search</span>
          <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light-primary dark:text-text-dark-primary focus:outline-none focus:ring-2 focus:ring-primary border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-10 placeholder:text-text-light-secondary placeholder:dark:text-text-dark-secondary pl-10 pr-4 text-sm font-normal leading-normal" placeholder="Search for jobs, courses, skills..." value="" />
        </label>
        <button className="relative flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-text-light-secondary dark:text-text-dark-secondary hover:bg-primary/10">
          <span className="material-symbols-outlined text-2xl">notifications</span>
          <div className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-yellow-400 border-2 border-card-light dark:border-card-dark"></div>
        </button>
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAoics8nwZ6jfdCW9-gKAebqb408Ci6MZICGMh0ZZc2LETOAcNgBE_-bOY0iqzFwVIei4mkfK3ik7w2UUYh7Qin8cBDszVkry2zKqW-RXEJ7fsIAT9qqYGQMHnTmONWMX2VCy8Mdrmpp9SXeVdvaw8fjqKVHO58uRcgPejtPUoRjweAsdmQGAvnCncXhPbJx_v0VRc5om83TVsSnoSj5T_w9AG-4PGrmKkdYr_ES52DQbyMKk4yVaJA03EQUtAOW6yJOSgfbMsLGLZn")' }}></div>
      </div>
    </header>
  );
};

export default TopNavBar;
