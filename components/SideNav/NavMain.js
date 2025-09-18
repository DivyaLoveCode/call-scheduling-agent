"use client";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from "@components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@components/ui/collapsible";

export default function NavMain({ items }) {
  const pathname = usePathname(); // Get the current route

  // Checks if the item is active based on its URL
  const isActive = (url) => pathname === url; // Exact match for top-level menus

  // Checks if the parent should be active (any submenu matches)
  const isParentActive = (parentUrl, subItems) =>
    isActive(parentUrl) ||
    (subItems && subItems.some((subItem) => pathname.startsWith(subItem.url)));

  return (
    <SidebarGroup>
      {/* <SidebarGroupLabel>Platform</SidebarGroupLabel> */}
      <SidebarMenu>
        {items.map((item) => {
          const hasSubItems = item.items && item.items.length > 0;

          return hasSubItems ? (
            <Collapsible
              key={item.title}
              asChild
              defaultOpen={isParentActive(item.url, item.items)} // Expand if parent or submenu is active
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className={
                      isParentActive(item.url, item.items)
                        ? "!bg-primary/10 !text-primary"
                        : ""
                    }
                  >
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
                  <SidebarMenuSub>
                    {item.items?.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton asChild>
                          <Link
                            href={[process.env.SITE_URL, subItem.url].join("")}
                            className={
                              isActive(subItem.url)
                                ? "!bg-primary/10 !text-primary"
                                : ""
                            }
                          >
                            {subItem.icon && <subItem.icon />}
                            <span>{subItem.title}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ) : (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <Link
                  href={[process.env.SITE_URL, item.url].join("")}
                  className={isActive(item.url) ? "!bg-primary/10 !text-primary" : ""}
                >
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
