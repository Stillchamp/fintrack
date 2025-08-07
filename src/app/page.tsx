
"use client";

import { useState } from 'react';
import { Sidebar } from '@/components/dashboard/sidebar';
import { MainContent } from '@/components/dashboard/main-content';
import { Header } from '@/components/dashboard/header';

export default function Home() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
      />
      <div className="flex flex-1 flex-col">
        <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        <MainContent activePage={activePage} setActivePage={setActivePage} />
      </div>
    </div>
  );
}
