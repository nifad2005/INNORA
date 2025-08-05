"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, BrainCircuit, Lightbulb, CalendarClock, Sparkles } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/business-solution', icon: Briefcase, label: 'Business Solution' },
  { href: '/mindset-coaching', icon: BrainCircuit, label: 'Mindset Coaching' },
  { href: '/creative-solution', icon: Lightbulb, label: 'Creative Solution' },
  { href: '/future-planning', icon: CalendarClock, label: 'Future Planning' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <Button variant="ghost" asChild className="h-auto w-full justify-start p-2">
              <Link href="/">
                <Sparkles className="h-7 w-7 text-primary" />
                <span className="text-xl font-bold ml-2">Innora Hub</span>
              </Link>
            </Button>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{ children: item.label, side: 'right', align: 'center' }}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-8 w-full">
            {children}
          </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
