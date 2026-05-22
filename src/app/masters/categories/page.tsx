
"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Tags, Settings2, Loader2, Info, ArrowRight, ShieldCheck, Activity } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCollection, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

const CATEGORY_DATA = [
  { name: "Electrical Assets", assetCount: 68, priority: "High", sub: "UPS, Transformers, DBs", avgHealth: 92 },
  { name: "HVAC Systems", assetCount: 42, priority: "Critical", sub: "Chillers, AHUs, FCUs", avgHealth: 78 },
  { name: "Network & IT Infrastructure", assetCount: 55, priority: "High", sub: "Servers, Switches, Racks", avgHealth: 95 },
  { name: "Security Systems", assetCount: 47, priority: "Medium", sub: "Access Control, Gates", avgHealth: 88 },
  { name: "Fire & Safety Equipment", assetCount: 30, priority: "Critical", sub: "Extinguishers, Alarms", avgHealth: 82 },
  { name: "Elevators & Escalators", assetCount: 12, priority: "High", sub: "Passenger, Service Lifts", avgHealth: 74 },
  { name: "Surveillance Equipment", assetCount: 18, priority: "Medium", sub: "IP Cameras, NVRs", avgHealth: 85 },
  { name: "Lighting Systems", assetCount: 40, priority: "Low", sub: "Facade, Internal, Street", avgHealth: 90 },
  { name: "Water Management Systems", assetCount: 20, priority: "Medium", sub: "Pumps, STPs, RO Units", avgHealth: 81 },
  { name: "Parking Infrastructure", assetCount: 15, priority: "Low", sub: "Boom Barriers, Sensors", avgHealth: 87 },
  { name: "Facility Equipment", assetCount: 14, priority: "Medium", sub: "Tools, Spares, Furniture", avgHealth: 89 },
  { name: "Communication Systems", assetCount: 10, priority: "High", sub: "EPABX, Paging, PA Systems", avgHealth: 94 },
  { name: "Renewable Energy Assets", assetCount: 8, priority: "Medium", sub: "Solar Panels, Inverters", avgHealth: 96 },
  { name: "Smart IoT Devices", assetCount: 15, priority: "Low", sub: "Temp Sensors, Smart Meters", avgHealth: 91 },
  { name: "Miscellaneous Assets", assetCount: 5, priority: "Low", sub: "General Store Items", avgHealth: 93 },
]

export default function CategoriesPage() {
  const db = useFirestore()
  const categoriesRef = useMemo(() => (db ? collection(db, "categories") : null), [db])
  const { data: categories, loading } = useCollection(categoriesRef)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    priority: "Medium",
    assetCount: 0
  })

  const handleAddCategory = () => {
    if (!db) return
    const newCategory = {
      ...formData,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "categories"), newCategory)
      .then(() => {
        setIsDialogOpen(false)
        setFormData({ name: "", priority: "Medium", assetCount: 0 })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "categories",
          operation: "create",
          requestResourceData: newCategory,
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const displayData = categories && categories.length > 0 ? [...categories, ...CATEGORY_DATA] : CATEGORY_DATA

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
              <p className="text-muted-foreground">Manage facility asset classifications across 15 categories (399 Total Assets).</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> New Category
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Add Category</DialogTitle>
                  <DialogDescription>Create a new classification for facility assets.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="cat-name">Category Name</Label>
                    <Input id="cat-name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="cat-priority">Default Priority</Label>
                    <Select value={formData.priority} onValueChange={(val) => setFormData({...formData, priority: val})}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddCategory} className="rounded-xl w-full">Save Category</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="glass-card border-none overflow-hidden">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 border-b hover:bg-muted/30">
                    <TableHead>Category Name</TableHead>
                    <TableHead>Sub-types</TableHead>
                    <TableHead>Asset Count</TableHead>
                    <TableHead>Health Avg</TableHead>
                    <TableHead>Default Priority</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
                      </TableCell>
                    </TableRow>
                  ) : displayData.map((cat: any, idx: number) => (
                    <TableRow 
                      key={cat.id || idx} 
                      className="hover:bg-primary/5 border-muted/20 cursor-pointer group"
                      onClick={() => setSelectedCategory(cat)}
                    >
                      <TableCell className="font-semibold group-hover:text-primary transition-colors">{cat.name}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{cat.sub || "General"}</TableCell>
                      <TableCell className="font-medium">{cat.assetCount || 0} Units</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Activity className={`h-3 w-3 ${cat.avgHealth && cat.avgHealth < 80 ? 'text-rose-500' : 'text-emerald-500'}`} />
                          <span className="text-xs font-bold">{cat.avgHealth || 90}%</span>
                        </div>
                      </TableCell>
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
                        <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          <Info className="h-4 w-4 text-primary" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
            <DialogContent className="sm:max-w-[600px] rounded-3xl">
              {selectedCategory && (
                <>
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl">
                      <Tags className="h-6 w-6 text-primary" /> {selectedCategory.name} Details
                    </DialogTitle>
                    <DialogDescription>Detailed breakdown of assets and performance for this classification.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-6 py-6">
                    <div className="grid grid-cols-3 gap-4">
                      <Card className="bg-primary/5 border-none">
                        <CardContent className="pt-6 text-center">
                          <p className="text-xs text-muted-foreground uppercase font-bold">Units</p>
                          <p className="text-2xl font-bold">{selectedCategory.assetCount}</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-primary/5 border-none">
                        <CardContent className="pt-6 text-center">
                          <p className="text-xs text-muted-foreground uppercase font-bold">Health</p>
                          <p className={`text-2xl font-bold ${selectedCategory.avgHealth < 80 ? 'text-rose-500' : 'text-emerald-500'}`}>
                            {selectedCategory.avgHealth}%
                          </p>
                        </CardContent>
                      </Card>
                      <Card className="bg-primary/5 border-none">
                        <CardContent className="pt-6 text-center">
                          <p className="text-xs text-muted-foreground uppercase font-bold">Priority</p>
                          <p className="text-sm font-bold mt-2">{selectedCategory.priority}</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-bold flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-primary" /> Maintenance Overview
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Operational Efficiency</span>
                          <span className="font-bold">94%</span>
                        </div>
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary w-[94%]" />
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground italic leading-relaxed">
                        This category includes: {selectedCategory.sub}. Maintenance for these assets is typically handled by {selectedCategory.priority === 'Critical' ? 'High-Priority Response' : 'Scheduled Maintenance'} teams.
                      </p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setSelectedCategory(null)} className="rounded-xl">Close</Button>
                    <Button className="rounded-xl gap-2">View Asset List <ArrowRight className="h-4 w-4" /></Button>
                  </DialogFooter>
                </>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  )
}
