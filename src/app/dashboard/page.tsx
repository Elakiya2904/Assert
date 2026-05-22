
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { KPIWidgets, StatusCards } from "@/components/dashboard/kpi-widgets"
import { MaintenanceTrendChart, AssetCategoryChart, HealthWidget } from "@/components/dashboard/charts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Download } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const upcomingMaintenance = [
  { id: "MNT-981", asset: "CCTV Camera Node #42", date: "Oct 24, 2023", priority: "Low", technician: "Sarah Jones" },
  { id: "MNT-982", asset: "Backup Generator #01", date: "Oct 25, 2023", priority: "High", technician: "Mike Ross" },
  { id: "MNT-983", asset: "Main Switchboard B", date: "Oct 26, 2023", priority: "Critical", technician: "Unassigned" },
  { id: "MNT-984", asset: "Fire Alarm Sensors", date: "Oct 27, 2023", priority: "Medium", technician: "David Smith" },
]

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">Control Center</h2>
              <p className="text-muted-foreground">Tech Park Facility Operations & Asset Management.</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Link href="/masters/assets">
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> Add Asset
                </Button>
              </Link>
              <Button variant="outline" className="rounded-full gap-2 border-primary/20 hover:bg-primary/5">
                <Download className="h-4 w-4" /> Export Data
              </Button>
            </div>
          </div>

          <KPIWidgets />
          <StatusCards />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4 glass-card border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Maintenance Trends</CardTitle>
                  <CardDescription>Monthly completed vs pending tasks.</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <MaintenanceTrendChart />
              </CardContent>
            </Card>
            
            <Card className="lg:col-span-3 glass-card border-none">
              <CardHeader>
                <CardTitle>Asset Distribution</CardTitle>
                <CardDescription>Total inventory across 15 facility categories (399 Assets).</CardDescription>
              </CardHeader>
              <CardContent>
                <AssetCategoryChart />
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-2 glass-card border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Upcoming Maintenance</CardTitle>
                  <CardDescription>Next 7 days scheduled actions.</CardDescription>
                </div>
                <Link href="/masters/maintenance">
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">View Schedule</Button>
                </Link>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead>Asset</TableHead>
                      <TableHead>Scheduled Date</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Technician</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {upcomingMaintenance.map((m) => (
                      <TableRow key={m.id} className="hover:bg-primary/5 border-muted/20">
                        <TableCell className="font-medium">{m.asset}</TableCell>
                        <TableCell>{m.date}</TableCell>
                        <TableCell>
                          <Badge 
                            variant="secondary" 
                            className={
                              m.priority === 'Critical' ? 'bg-rose-100 text-rose-700' : 
                              m.priority === 'High' ? 'bg-amber-100 text-amber-700' :
                              'bg-emerald-100 text-emerald-700'
                            }
                          >
                            {m.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{m.technician}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <HealthWidget />
          </div>
        </main>
      </div>
    </div>
  )
}
