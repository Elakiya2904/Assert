
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShieldCheck, Plus, Clock, AlertTriangle } from "lucide-react"

const profiles = [
  { name: "Critical Life Safety", interval: "Weekly", category: "Fire & Safety", color: "text-rose-600 bg-rose-50" },
  { name: "Standard Electrical", interval: "Monthly", category: "Electrical Assets", color: "text-amber-600 bg-amber-50" },
  { name: "IT Infrastructure", interval: "Quarterly", category: "Network", color: "text-blue-600 bg-blue-50" },
  { name: "HVAC Peak Performance", interval: "Bi-Weekly", category: "HVAC Systems", color: "text-emerald-600 bg-emerald-50" },
]

export default function MaintenanceProfilesPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <ShieldCheck className="h-8 w-8 text-primary" /> Maintenance Profiles
              </h2>
              <p className="text-muted-foreground">Define inspection frequencies and task templates.</p>
            </div>
            <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4" /> New Profile
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {profiles.map((p) => (
              <Card key={p.name} className="glass-card border-none">
                <CardContent className="pt-6">
                  <div className={`p-2 w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${p.color}`}>
                    <Clock className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.category}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <AlertTriangle className="h-3 w-3 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-widest">{p.interval} Checks</span>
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
