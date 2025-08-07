
"use client";

import { useState } from 'react';
import { Sidebar } from '@/components/dashboard/sidebar';
import { MainContent } from '@/components/dashboard/main-content';

export default function Home() {
  const [activePage, setActivePage] = useState('Dashboard');

  const handleNavigation = (page: string) => {
    if (page === 'Transactions' && activePage !== 'Transactions') {
      // Stay on dashboard view but this would allow for logic
      // to switch to a dedicated transactions page if desired.
      // For now, we are handling tabs within MainContent, but clicking
      // the sidebar should control the main page view.
      setActivePage('Transactions');
    } else {
      setActivePage(page);
    }
  };


  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <Sidebar activePage={activePage} setActivePage={handleNavigation} />
      <MainContent activePage={activePage} setActivePage={handleNavigation} />
    </div>
  );
}
