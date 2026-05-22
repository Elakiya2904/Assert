
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Settings, Bell, Shield, User, Globe, Database } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <Settings className="h-8 w-8 text-primary" /> System Settings
            </h2>
            <p className="text-muted-foreground">Configure global preferences and park-wide operational rules.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" /> Notifications</CardTitle>
                <CardDescription>Configure how alerts are sent to technicians.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Critical Alert Push</Label>
                    <p className="text-xs text-muted-foreground">Send mobile notifications for health &lt; 20%.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Weekly Summary Email</Label>
                    <p className="text-xs text-muted-foreground">Digest of all completed tasks for management.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> Security & Privacy</CardTitle>
                <CardDescription>Manage data access and system authentication.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col gap-2">
                  <Button variant="outline" className="justify-start rounded-xl gap-2">
                    <User className="h-4 w-4" /> Two-Factor Authentication
                  </Button>
                  <Button variant="outline" className="justify-start rounded-xl gap-2">
                    <Globe className="h-4 w-4" /> API Access Keys
                  </Button>
                  <Button variant="outline" className="justify-start rounded-xl gap-2">
                    <Database className="h-4 w-4" /> System Logs (Audit Trail)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
