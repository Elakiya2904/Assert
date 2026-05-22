
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Bell, Plus, Mail, MessageSquare, Smartphone } from "lucide-react"

const channels = [
  { type: "Email", status: "Enabled", icon: Mail, description: "Official reports and compliance alerts." },
  { type: "SMS / Text", status: "Critical Only", icon: MessageSquare, description: "High-priority hardware failure alerts." },
  { type: "Push Notification", status: "Enabled", icon: Smartphone, description: "Mobile app alerts for field technicians." },
]

export default function NotificationMasterPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <Bell className="h-8 w-8 text-primary" /> Notification Master
            </h2>
            <p className="text-muted-foreground">Manage communication channels and alert routing rules.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {channels.map((c) => (
              <Card key={c.type} className="glass-card border-none">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <c.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold text-emerald-500 uppercase">{c.status}</span>
                  </div>
                  <h3 className="text-lg font-bold">{c.type}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.description}</p>
                  <Button variant="outline" className="w-full mt-6 rounded-xl">Configure Routing</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
