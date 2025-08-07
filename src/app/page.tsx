
"use client";

import { useState } from 'react';
import { Sidebar } from '@/components/dashboard/sidebar';
import { MainContent } from '@/components/dashboard/main-content';

export default function Home() {
  const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <MainContent activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}
