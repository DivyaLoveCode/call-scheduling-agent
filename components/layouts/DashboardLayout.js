'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarRail,
  SidebarInset,
} from '@components/ui/sidebar';

import {
  LayoutDashboard,
  Settings,
  CalendarPlus,
  Calendar,
  PanelLeft,          //  ← icon for the toggle button
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  const menu = [
    { label: 'Dashboard', href: '/dashboard',              icon: <LayoutDashboard /> },
    { label: 'Settings',  href: '/dashboard/settings',     icon: <Settings /> },
    { label: 'Create Schedule',    href: '/dashboard/schedule',     icon: <CalendarPlus /> },
    { label: 'View Schedule',      href: '/dashboard/view_schedule',icon: <Calendar /> },
  ];

  return (
    /* 1️⃣  keep sidebar closed initially */
    <SidebarProvider defaultOpen={false}>
      {/* 2️⃣  single toggle button (always visible) */}
      <SidebarTrigger className="fixed top-2 left-2 z-50 text-gray-700">
        <PanelLeft className="size-6" />
      </SidebarTrigger>

      <Sidebar collapsible="offcanvas" className="bg-sidebar text-sidebar-foreground">
        <SidebarHeader className="items-center justify-between">
          <h1 className="font-bold text-lg pl-4">My&nbsp;App</h1>
        </SidebarHeader>

        <SidebarContent className="pl-6">
          <SidebarMenu className="space-y-4 mt-6">
            {menu.map(({ label, href, icon }) => (
              <SidebarMenuItem key={href}>
                {/* 3️⃣  Link wraps the whole button */}
                <Link href={href}>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(href)}
                    tooltip={label}
                    /*  icons + text on same row  */
                    className="flex items-center gap-2 w-full text-base font-lg"
                  >
                    {icon}
                    <span className='text-lg font-lg my-4'>{label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>

      <SidebarRail />
      <SidebarInset className="p-4 overflow-y-auto">{children}</SidebarInset>
    </SidebarProvider>
  );
}
