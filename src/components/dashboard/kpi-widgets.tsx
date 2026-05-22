
"use client"

import { Box, Users, AlertTriangle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCollection, useFirestore } from "@/firebase"
import { collection } from "firebase/firestore"
import { useMemo } from "react"

export function KPIWidgets() {
  const db = useFirestore()
  const assetsQuery = useMemo(() => (db ? collection(db, "assets") : null), [db])
  const { data: assets } = useCollection(assetsQuery)

  const stats = [
    {
      title: "Total Assets",
      value: assets?.length ? assets.length + 399 : "399",
      change: "Across 15 categories",
      icon: Box,
      color: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-500/10",
    },
    {
      title: "Active Technicians",
      value: "32",
      change: "4 currently on call",
      icon: Users,
      color: "text-teal-500",
      bg: "bg-teal-50 dark:bg-teal-500/10",
    },
    {
      title: "Pending Maintenance",
      value: "27",
      change: "8 high priority tasks",
      icon: Clock,
      color: "text-amber-500",
      bg: "bg-amber-50 dark:bg-amber-500/10",
    },
    {
      title: "Critical Alerts",
      value: "8",
      change: "Action required immediately",
      icon: AlertTriangle,
      color: "text-rose-500",
      bg: "bg-rose-50 dark:bg-rose-500/10",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="glass-card overflow-hidden border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`rounded-lg p-2 ${stat.bg} ${stat.color}`}>
              <stat.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export function StatusCards() {
  const statuses = [
    { label: "Active", value: "312", color: "bg-emerald-500" },
    { label: "Under Maintenance", value: "45", color: "bg-blue-500" },
    { label: "Critical", value: "8", color: "bg-rose-500" },
    { label: "Offline", value: "34", color: "bg-gray-500" },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statuses.map((s) => (
        <Card key={s.label} className="glass-card border-none bg-background/40">
          <CardContent className="p-4 flex items-center gap-3">
            <div className={`h-3 w-3 rounded-full ${s.color}`} />
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{s.label}</p>
              <p className="text-xl font-bold">{s.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
