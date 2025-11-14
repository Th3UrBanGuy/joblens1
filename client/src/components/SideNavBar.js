import React from 'react';

const SideNavBar = () => {
  return (
    <aside className="flex flex-col w-64 bg-card-light dark:bg-card-dark p-4 border-r border-border-light dark:border-border-dark">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBF7z6v4rWR5S7tN08pL8PS3jT9fE22nkmSylT5H_F65FJEbzAssHlfvTcewkFgaur8FcxOP0uGDIs22ytWy1uYwFLjH1zBngEewD9AjDhMPCdTIOzqrKrJ7q7y0hsbVK3vsuxnKpUyboz_5wXH9aaWERiPftKuJ9LUmXTP2N06QtINsv3MGRaxz1l5ftngB961mVgQH04QAewq52eJWhs-IOfTWgpyyOiZT97td0ofLFxfvZZC4L4UpAm4Ac_cQAvdBFNjomUucoxi")' }}></div>
        <div className="flex flex-col">
          <h1 className="text-text-light-primary dark:text-text-dark-primary text-base font-bold leading-normal">CareerPath AI</h1>
          <p className="text-text-light-secondary dark:text-text-dark-secondary text-sm font-normal leading-normal">Your Future, Accelerated</p>
        </div>
      </div>
      <nav className="flex flex-col gap-2 flex-grow">
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/20 text-primary" href="#">
          <span className="material-symbols-outlined text-2xl">dashboard</span>
          <p className="text-sm font-medium leading-normal">Dashboard</p>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 text-text-light-secondary dark:text-text-dark-secondary hover:bg-primary/10 rounded-lg" href="#">
          <span className="material-symbols-outlined text-2xl">timeline</span>
          <p className="text-sm font-medium leading-normal">My Roadmap</p>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 text-text-light-secondary dark:text-text-dark-secondary hover:bg-primary/10 rounded-lg" href="#">
          <span className="material-symbols-outlined text-2xl">work</span>
          <p className="text-sm font-medium leading-normal">Job Search</p>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 text-text-light-secondary dark:text-text-dark-secondary hover:bg-primary/10 rounded-lg" href="#">
          <span className="material-symbols-outlined text-2xl">school</span>
          <p className="text-sm font-medium leading-normal">Learning Hub</p>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 text-text-light-secondary dark:text-text-dark-secondary hover:bg-primary/10 rounded-lg" href="#">
          <span className="material-symbols-outlined text-2xl">person</span>
          <p className="text-sm font-medium leading-normal">Profile</p>
        </a>
      </nav>
      <div className="flex flex-col gap-2">
        <a className="flex items-center gap-3 px-3 py-2 text-text-light-secondary dark:text-text-dark-secondary hover:bg-primary/10 rounded-lg" href="#">
          <span className="material-symbols-outlined text-2xl">settings</span>
          <p className="text-sm font-medium leading-normal">Settings</p>
        </a>
        <div className="border-t border-border-light dark:border-border-dark my-2"></div>
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBH0walNhyiUClDZRrP-yyvB19e5LVzHGpQ9eK_3aIyfFO0UdQzXtpZgAoj3KMs3huOYB_sjwbEpeWb4zLPcunCbvF8Zr9RccFfVPozyNroiXHza7TezEaryLFLKvUoxC_KOprFwH3Dsk5jMPMwsoj_VYkyvQ-i98Gg1BqxUat-YsbpUmSaNW99sZuyXecZmQ7oOzInUeLkhFOKKXICa0mWBMvcvjP4Z8vrbaVaedEDEa5nobYlw9usUH-IvSrzNT79gPxfalW7d_QR")' }}></div>
          <div className="flex flex-col">
            <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">Jordan Smith</p>
            <p className="text-text-light-secondary dark:text-text-dark-secondary text-xs">j.smith@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SideNavBar;
