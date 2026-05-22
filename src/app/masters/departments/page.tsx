
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Plus, Users, Settings } from "lucide-react"

const depts = [
  { name: "Facilities Management", lead: "Sarah Miller", staff: 12, assets: 250 },
  { name: "Electrical & Power", lead: "Robert Chen", staff: 8, assets: 68 },
  { name: "Network Operations", lead: "Kevin Vough", staff: 6, assets: 55 },
  { name: "Security & Safety", lead: "Elena Rodriguez", staff: 6, assets: 95 },
]

export default function DepartmentMasterPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Building2 className="h-8 w-8 text-primary" /> Department Master
              </h2>
              <p className="text-muted-foreground">Manage organizational units and staff allocation.</p>
            </div>
            <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4" /> Add Department
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {depts.map((d) => (
              <Card key={d.name} className="glass-card border-none">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{d.name}</h3>
                      <p className="text-sm text-muted-foreground">Dept Lead: {d.lead}</p>
                    </div>
                    <Button variant="ghost" size="icon"><Settings className="h-4 w-4" /></Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t pt-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">{d.staff} Team Members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">{d.assets} Managed Assets</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
