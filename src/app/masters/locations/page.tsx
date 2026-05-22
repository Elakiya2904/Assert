
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Plus, MoreVertical } from "lucide-react"

const locations = [
  { id: "LOC-A", name: "Sector A - Main Block", subzones: ["Roof", "Fl 1-10", "Data Center"], assets: 145 },
  { id: "LOC-B", name: "Sector B - R&D Wing", subzones: ["Labs", "Workspaces"], assets: 98 },
  { id: "LOC-C", name: "Sector C - Logistics", subzones: ["Warehouse", "Loading Dock"], assets: 56 },
  { id: "LOC-G", name: "Basement Levels", subzones: ["B1 Parking", "B2 Utilities"], assets: 100 },
]

export default function LocationMasterPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <MapPin className="h-8 w-8 text-primary" /> Location Master
              </h2>
              <p className="text-muted-foreground">Manage park sectors, floors, and specific sub-zones.</p>
            </div>
            <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4" /> Add Location
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {locations.map((loc) => (
              <Card key={loc.id} className="glass-card border-none relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button>
                </div>
                <CardContent className="pt-6">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{loc.id}</span>
                  <h3 className="text-xl font-bold mt-1">{loc.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {loc.subzones.map(sub => (
                      <span key={sub} className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground uppercase">{sub}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t pt-4">
                    <span className="text-sm text-muted-foreground">Managed Assets</span>
                    <span className="text-lg font-bold">{loc.assets}</span>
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
