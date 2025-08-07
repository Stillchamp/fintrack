
"use client";

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { LayoutDashboard, List, BarChart2, Settings, Wallet } from 'lucide-react';
import Image from 'next/image';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Transactions', icon: List },
  { name: 'Reports', icon: BarChart2 },
  { name: 'Settings', icon: Settings },
];

export function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="hidden w-64 flex-col border-r bg-card shadow-sm md:flex">
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center gap-2 font-semibold">
          <Wallet className="h-6 w-6 text-primary" />
          <span>FinTrack</span>
        </div>
      </div>
      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item) => (
          <Button
            key={item.name}
            variant={activePage === item.name ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => setActivePage(item.name)}
          >
            <item.icon className="mr-2 h-4 w-4" />
            {item.name}
          </Button>
        ))}
      </nav>
      <div className="mt-auto p-4">
        <Separator className="my-2" />
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <Image src="https://placehold.co/36x36" alt="User Avatar" width={36} height={36} data-ai-hint="profile picture" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">User</p>
            <p className="text-xs text-muted-foreground">user@fintrack.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
