
"use client";
import React from 'react';
import { MainContent } from './main-content';
import { Sidebar } from './sidebar';

export function DashboardClient() {
  const [activePage, setActivePage] = React.useState('Dashboard');

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <MainContent activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}
