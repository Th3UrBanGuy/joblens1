import React from 'react';
import SideNavBar from './SideNavBar';
import TopNavBar from './TopNavBar';

const Layout = ({ children }) => {
  return (
    <div className="relative flex min-h-screen w-full">
      <SideNavBar />
      <main className="flex-1 flex flex-col">
        <TopNavBar />
        <div className="p-6 lg:p-10 flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
