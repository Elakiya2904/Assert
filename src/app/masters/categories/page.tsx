
"use client"

import { useMemo } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Tags, Settings2 } from "lucide-react"
import { useCollection, useFirestore } from "@/firebase"
import { collection } from "firebase/firestore"

export default function CategoriesPage() {
  const db = useFirestore()
  const categoriesRef = useMemo(() => (db ? collection(db, "categories") : null), [db])
  const { data: categories, loading } = useCollection(categoriesRef)

  const defaultCategories = [
    { name: "Electrical Assets", count: 68, priority: "High" },
    { name: "HVAC Systems", count: 42, priority: "Critical" },
    { name: "Network & IT Infrastructure", count: 55, priority: "High" },
    { name: "Security Systems", count: 47, priority: "Medium" },
    { name: "Fire & Safety Equipment", count: 30, priority: "Critical" },
    { name: "Elevators & Escalators", count: 12, priority: "High" },
    { name: "Surveillance Equipment", count: 18, priority: "Medium" },
    { name: "Lighting Systems", count: 40, priority: "Low" },
    { name: "Water Management Systems", count: 20, priority: "Medium" },
    { name: "Parking Infrastructure", count: 15, priority: "Low" },
    { name: "Facility Equipment", count: 14, priority: "Low" },
    { name: "Communication Systems", count: 10, priority: "Medium" },
    { name: "Renewable Energy Assets", count: 8, priority: "High" },
    { name: "Smart IoT Devices", count: 15, priority: "Medium" },
    { name: "Miscellaneous Assets", count: 5, priority: "Low" },
  ]

  const displayData = categories && categories.length > 0 ? categories : defaultCategories

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Tags className="h-8 w-8 text-primary" /> Asset Categories
              </h2>
              <p className="text-muted-foreground">Manage facility asset classifications.</p>
            </div>
            <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4" /> New Category
            </Button>
          </div>

          <Card className="glass-card border-none">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 border-b hover:bg-muted/30">
                    <TableHead>Category Name</TableHead>
                    <TableHead>Asset Count</TableHead>
                    <TableHead>Default Priority</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {displayData.map((cat: any) => (
                    <TableRow key={cat.name} className="hover:bg-primary/5 border-muted/20">
                      <TableCell className="font-semibold">{cat.name}</TableCell>
                      <TableCell>{cat.count || cat.assetCount || 0} Assets</TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline"
                          className={
                            cat.priority === 'Critical' ? 'border-rose-200 text-rose-700 bg-rose-50' : 
                            cat.priority === 'High' ? 'border-amber-200 text-amber-700 bg-amber-50' :
                            'border-emerald-200 text-emerald-700 bg-emerald-50'
                          }
                        >
                          {cat.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="rounded-full"><Settings2 className="h-4 w-4 text-muted-foreground" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
