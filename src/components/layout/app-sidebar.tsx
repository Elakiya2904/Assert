
"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Users,
  Box,
  Tags,
  MapPin,
  Truck,
  ShieldCheck,
  Building2,
  Bell,
  Settings,
  FileBarChart,
  Activity,
  Cpu,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

const data = {
  navMain: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Predictive AI", url: "/predictive", icon: Cpu },
  ],
  masters: [
    { title: "User Master", url: "/masters/users", icon: Users },
    { title: "Asset Master", url: "/masters/assets", icon: Box },
    { title: "Asset Categories", url: "/masters/categories", icon: Tags },
    { title: "Location Master", url: "/masters/locations", icon: MapPin },
    { title: "Vendor Master", url: "/masters/vendors", icon: Truck },
    { title: "Maintenance Profiles", url: "/masters/maintenance", icon: ShieldCheck },
    { title: "Department Master", url: "/masters/departments", icon: Building2 },
    { title: "Notification Master", url: "/masters/notifications", icon: Bell },
    { title: "Status Master", url: "/masters/status", icon: Activity },
  ],
  system: [
    { title: "Reports", url: "/reports", icon: FileBarChart },
    { title: "Settings", url: "/settings", icon: Settings },
  ]
}

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className="border-r bg-sidebar/50 backdrop-blur-md">
      <SidebarHeader className="flex flex-row items-center gap-2 px-4 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
          <Box className="h-6 w-6" />
        </div>
        <div className="flex flex-col gap-0.5 group-data-[collapsible=icon]:hidden">
          <span className="text-lg font-bold tracking-tight text-foreground">AssetOS</span>
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Control Center</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Master Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.masters.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Analytics & System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.system.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
