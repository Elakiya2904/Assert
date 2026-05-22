
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileBarChart, Download, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const reports = [
  { title: "Monthly Asset Health Summary", description: "Aggregated health scores across all categories for the last 30 days.", type: "PDF / Excel" },
  { title: "Maintenance Cost Analysis", description: "Operational expenditure report including spare parts and labor.", type: "Excel" },
  { title: "SLA Compliance Report", description: "Vendor response time and task completion performance metrics.", type: "PDF" },
  { title: "Inventory Audit Trail", description: "Complete record of asset movements and status changes.", type: "PDF / Excel" },
]

export default function ReportsPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <FileBarChart className="h-8 w-8 text-primary" /> Analytical Reports
              </h2>
              <p className="text-muted-foreground">Generate and export facility operation data.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-full gap-2">
                <Calendar className="h-4 w-4" /> Oct 2023
              </Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {reports.map((report) => (
              <Card key={report.title} className="glass-card border-none hover:translate-y-[-2px] transition-transform cursor-pointer">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <Download className="h-4 w-4 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded uppercase">{report.type}</span>
                    <Button variant="ghost" size="sm" className="text-xs">Download Now</Button>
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
