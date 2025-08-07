"use client";

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, Menu, Search, Wallet } from 'lucide-react';
import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-auto flex-col gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 sm:px-6">
      <div className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
               <div className="flex items-center gap-2 text-lg font-semibold">
                  <Wallet className="h-6 w-6 text-primary" />
                  <span>FinTrack</span>
                </div>
            </SheetContent>
          </Sheet>
          <div className="hidden items-center gap-2 md:flex">
            <Wallet className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">FinTrack</h1>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[320px]"
            />
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
          </Button>
          <Avatar>
            <Image src="https://placehold.co/40x40" alt="User Avatar" width={40} height={40} data-ai-hint="user avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold tracking-tight">Wallet Ledger</h2>
          <div className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Active
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2 overflow-hidden">
            <Avatar className="inline-block h-8 w-8 rounded-full ring-2 ring-background">
              <Image src="https://placehold.co/32x32" alt="Ava" width={32} height={32} data-ai-hint="woman face" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Avatar className="inline-block h-8 w-8 rounded-full ring-2 ring-background">
              <Image src="https://placehold.co/32x32" alt="Liam" width={32} height={32} data-ai-hint="man face" />
              <AvatarFallback>L</AvatarFallback>
            </Avatar>
            <Avatar className="inline-block h-8 w-8 rounded-full ring-2 ring-background">
              <Image src="https://placehold.co/32x32" alt="Noah" width={32} height={32} data-ai-hint="person face" />
              <AvatarFallback>N</AvatarFallback>
            </Avatar>
            <Avatar className="inline-block h-8 w-8 rounded-full ring-2 ring-background">
              <AvatarFallback>+12</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-auto md:inline-flex">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>
      </Tabs>
    </header>
  );
}
