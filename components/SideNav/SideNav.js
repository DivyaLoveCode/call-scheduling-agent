"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@components/ui/sidebar";

import {
  LayoutDashboard,
  Settings,
  CalendarCheck2,
  PlusSquare
} from "lucide-react";

import NavMain from "./NavMain";
import NavUser from "./NavUser";
// import TeamSwitcher from "./TeamSwitcher";

const data = {
  user: {
    name: "Admin",
    email: "admin@gmail.com",
    avatar: process.env.SITE_LOGO_SMALL,
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: true,
      items: [],
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings,
      isActive: true,
      items: [],
    },
    {
      title: "View Schedule",
      url: "/dashboard/view-schedule",
      icon: CalendarCheck2,
      isActive: true,
      items: [],
    },
    {
      title: "Create Schedule",
      url: "/dashboard/schedule",
      icon: PlusSquare,
      isActive: true,
      items: [],
    },
  ],
};

export default function SideNav() {
  return (
    <Sidebar
      side="left"
      variant="sidebar"
      collapsible="icon"
      defaultCollapsed
      className="!border-0 shadow-lg"
    >
      {/* <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader> */}

      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
