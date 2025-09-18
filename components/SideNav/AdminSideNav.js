'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarRail,
} from '@components/ui/sidebar';

import NavMain from './NavMain';
import NavUser from './NavUser';

const adminNav = {
  user: {
    name: 'Admin',
    email: 'admin@example.com',
    avatar: process.env.SITE_LOGO_SMALL,
  },
  navMain: [
    {
      title: 'Dashboard',
      url: '/admin/dashboard',
      icon: require('lucide-react').LayoutDashboard,
      isActive: true,
    },
    {
      title: 'Customers',
      url: '/admin/dashboard/customers',
      icon: require('lucide-react').Users,
      isActive: true,
    },
    {
      title: 'Settings',
      url: '/admin/dashboard/settings',
      icon: require('lucide-react').Settings,
      isActive: true,
    },
  ],
};

export default function AdminSideNav() {
  return (
    <Sidebar
      side="left"
      variant="sidebar"
      collapsible="icon"
      defaultCollapsed
      className="!border-0 shadow-lg"
    >
      <SidebarContent>
        <NavMain items={adminNav.navMain} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={adminNav.user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
