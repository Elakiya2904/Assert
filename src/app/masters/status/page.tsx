
"use client"

import { useMemo } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, Plus, CheckCircle2, Clock, AlertCircle, PowerOff } from "lucide-react"
import { useCollection, useFirestore } from "@/firebase"
import { collection } from "firebase/firestore"

export default function StatusMasterPage() {
  const db = useFirestore()
  const statusesRef = useMemo(() => (db ? collection(db, "statuses") : null), [db])
  const { data: statuses } = useCollection(statusesRef)

  const defaultStatuses = [
    { name: "Active", color: "bg-emerald-500", icon: CheckCircle2, desc: "Operational and within parameters." },
    { name: "Maintenance", color: "bg-blue-500", icon: Clock, desc: "Scheduled servicing in progress." },
    { name: "Critical", color: "bg-rose-500", icon: AlertCircle, desc: "Immediate failure risk or malfunction." },
    { name: "Offline", color: "bg-slate-500", icon: PowerOff, desc: "Decommissioned or power-cut." },
  ]

  const displayData = statuses && statuses.length > 0 ? statuses : defaultStatuses

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Activity className="h-8 w-8 text-primary" /> Status Master
              </h2>
              <p className="text-muted-foreground">Define system-wide health and lifecycle status labels.</p>
            </div>
            <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4" /> Add Status
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {displayData.map((s: any) => {
              const IconComp = s.icon === 'CheckCircle2' ? CheckCircle2 : s.icon === 'Clock' ? Clock : s.icon === 'AlertCircle' ? AlertCircle : PowerOff
              return (
                <Card key={s.name} className="glass-card border-none">
                  <CardContent className="pt-6">
                    <div className={`p-2 w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${s.color} text-white`}>
                      <IconComp className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold">{s.name}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{s.desc || s.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </main>
      </div>
    </div>
  )
}
