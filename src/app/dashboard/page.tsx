
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { KPIWidgets } from "@/components/dashboard/kpi-widgets"
import { MaintenanceTrendChart, AssetCategoryChart } from "@/components/dashboard/charts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Download, FileText, UserPlus, Calendar } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const recentActivities = [
  { id: 1, action: "Asset Tag Registered", details: "HVAC-Unit-92 (North Wing)", time: "10 mins ago", status: "success" },
  { id: 2, action: "Maintenance Closed", details: "Elevator-02 Inspection", time: "1 hour ago", status: "default" },
  { id: 3, action: "Critical Alert Issued", details: "Server Rack B-12 Overheating", time: "2 hours ago", status: "destructive" },
  { id: 4, action: "New Technician Onboarded", details: "Robert Chen (Electrical)", time: "4 hours ago", status: "secondary" },
]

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
              <p className="text-muted-foreground">Real-time overview of Tech Park facilities and asset health.</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                <Plus className="h-4 w-4" /> Add Asset
              </Button>
              <Button variant="outline" className="rounded-full gap-2 border-primary/20 hover:bg-primary/5">
                <UserPlus className="h-4 w-4" /> Add User
              </Button>
              <Button variant="outline" className="rounded-full gap-2 border-primary/20 hover:bg-primary/5">
                <Download className="h-4 w-4" /> Reports
              </Button>
            </div>
          </div>

          <KPIWidgets />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4 glass-card border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Maintenance Trends</CardTitle>
                  <CardDescription>Monthly completed vs pending tasks.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-primary/5 text-primary">Live Data</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <MaintenanceTrendChart />
              </CardContent>
            </Card>
            
            <Card className="lg:col-span-3 glass-card border-none">
              <CardHeader>
                <CardTitle>Asset Categories</CardTitle>
                <CardDescription>Distribution across facility systems.</CardDescription>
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
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">View Schedule</Button>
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

            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>System logs and updates.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4">
                      <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                        activity.status === 'destructive' ? 'bg-rose-500' :
                        activity.status === 'success' ? 'bg-emerald-500' :
                        'bg-blue-500'
                      }`} />
                      <div className="grid gap-1">
                        <p className="text-sm font-semibold leading-none">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.details}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-medium">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-6 rounded-xl border-primary/20 hover:bg-primary/5">
                  View All Logs
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
