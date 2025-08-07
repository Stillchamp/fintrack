
"use client";

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { LayoutDashboard, List, BarChart2, Settings, Wallet, ChevronsLeft, ChevronsRight } from 'lucide-react';
import Image from 'next/image';
import { useWindowWidth } from '@react-hook/window-size';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Transactions', icon: List },
  { name: 'Reports', icon: BarChart2 },
  { name: 'Settings', icon: Settings },
];

export function Sidebar({ activePage, setActivePage, isOpen, toggleSidebar }: SidebarProps) {
  const onlyWidth = useWindowWidth();
  const isMobile = onlyWidth < 768;

  if (isMobile) {
    return (
      <div className={`fixed z-40 h-full transition-all duration-300 ${isOpen ? 'w-64' : 'w-0'} `}>
        <aside className={`flex h-full flex-col border-r bg-card shadow-sm ${isOpen ? 'w-64' : 'w-0'} overflow-hidden`}>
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
                  onClick={() => {
                    setActivePage(item.name);
                    toggleSidebar();
                  }}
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
      </div>
    );
  }


  return (
    <aside className={`relative transition-all duration-300 ease-in-out ${isOpen ? 'w-64' : 'w-20'} flex-col border-r bg-card shadow-sm hidden md:flex`}>
      <div className="flex h-16 items-center border-b px-6">
        <div className={`flex items-center gap-2 font-semibold ${!isOpen && "justify-center"}`}>
          <Wallet className="h-6 w-6 text-primary" />
          <span className={`${!isOpen && "hidden"}`}>FinTrack</span>
        </div>
      </div>
      <nav className="flex-1 space-y-2 p-2">
        {navItems.map((item) => (
          <Button
            key={item.name}
            variant={activePage === item.name ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => setActivePage(item.name)}
            title={item.name}
          >
            <item.icon className={`mr-2 h-4 w-4 ${!isOpen && "mr-0"}`} />
            <span className={`${!isOpen && "hidden"}`}>{item.name}</span>
          </Button>
        ))}
      </nav>
      <div className={`mt-auto p-4 ${!isOpen && "p-2"}`}>
        <Separator className="my-2" />
        <div className={`flex items-center gap-3 ${!isOpen && "justify-center"}`}>
          <Avatar className="h-9 w-9">
            <Image src="https://placehold.co/36x36" alt="User Avatar" width={36} height={36} data-ai-hint="profile picture" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className={`${!isOpen && "hidden"}`}>
            <p className="text-sm font-medium">User</p>
            <p className="text-xs text-muted-foreground">user@fintrack.com</p>
          </div>
        </div>
      </div>
       <Button 
        onClick={toggleSidebar} 
        variant="ghost" 
        size="icon" 
        className="absolute -right-5 top-1/2 -translate-y-1/2 rounded-full border bg-card hover:bg-card"
      >
        {isOpen ? <ChevronsLeft className="h-4 w-4" /> : <ChevronsRight className="h-4 w-4" />}
      </Button>
    </aside>
  );
}
