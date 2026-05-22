
"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Tags, Settings2, Loader2, Info, ArrowRight, ShieldCheck, Activity, BarChart3, Database } from "lucide-react"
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
  { name: "Electrical Assets", assetCount: 68, priority: "High", sub: "UPS, Transformers, DBs", avgHealth: 92, uptime: "99.8%" },
  { name: "HVAC Systems", assetCount: 42, priority: "Critical", sub: "Chillers, AHUs, FCUs", avgHealth: 78, uptime: "96.5%" },
  { name: "Network & IT Infrastructure", assetCount: 55, priority: "High", sub: "Servers, Switches, Racks", avgHealth: 95, uptime: "99.9%" },
  { name: "Security Systems", assetCount: 47, priority: "Medium", sub: "Access Control, Gates", avgHealth: 88, uptime: "99.2%" },
  { name: "Fire & Safety Equipment", assetCount: 30, priority: "Critical", sub: "Extinguishers, Alarms", avgHealth: 82, uptime: "100%" },
  { name: "Elevators & Escalators", assetCount: 12, priority: "High", sub: "Passenger, Service Lifts", avgHealth: 74, uptime: "94.2%" },
  { name: "Surveillance Equipment", assetCount: 18, priority: "Medium", sub: "IP Cameras, NVRs", avgHealth: 85, uptime: "98.1%" },
  { name: "Lighting Systems", assetCount: 40, priority: "Low", sub: "Facade, Internal, Street", avgHealth: 90, uptime: "99.0%" },
  { name: "Water Management Systems", assetCount: 20, priority: "Medium", sub: "Pumps, STPs, RO Units", avgHealth: 81, uptime: "97.4%" },
  { name: "Parking Infrastructure", assetCount: 15, priority: "Low", sub: "Boom Barriers, Sensors", avgHealth: 87, uptime: "99.5%" },
  { name: "Facility Equipment", assetCount: 14, priority: "Medium", sub: "Tools, Spares, Furniture", avgHealth: 89, uptime: "98.8%" },
  { name: "Communication Systems", assetCount: 10, priority: "High", sub: "EPABX, Paging, PA Systems", avgHealth: 94, uptime: "99.7%" },
  { name: "Renewable Energy Assets", assetCount: 8, priority: "Medium", sub: "Solar Panels, Inverters", avgHealth: 96, uptime: "99.9%" },
  { name: "Smart IoT Devices", assetCount: 15, priority: "Low", sub: "Temp Sensors, Smart Meters", avgHealth: 91, uptime: "98.9%" },
  { name: "Miscellaneous Assets", assetCount: 5, priority: "Low", sub: "General Store Items", avgHealth: 93, uptime: "99.4%" },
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
              <p className="text-muted-foreground">Detailed breakdown of 15 classification groups (399 Total Assets).</p>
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
                    <TableHead>Asset Types</TableHead>
                    <TableHead>Inventory Count</TableHead>
                    <TableHead>Health Avg</TableHead>
                    <TableHead>Priority Level</TableHead>
                    <TableHead className="text-right">Full Report</TableHead>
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
            <DialogContent className="sm:max-w-[650px] rounded-3xl p-0 overflow-hidden">
              {selectedCategory && (
                <div className="flex flex-col">
                  <div className="bg-primary/5 p-8 border-b">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 bg-primary text-white rounded-2xl">
                        <Tags className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{selectedCategory.name}</h3>
                        <p className="text-sm text-muted-foreground">Comprehensive classification analysis</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white dark:bg-black/20 p-4 rounded-2xl border">
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Total Assets</p>
                        <p className="text-2xl font-black text-primary">{selectedCategory.assetCount}</p>
                      </div>
                      <div className="bg-white dark:bg-black/20 p-4 rounded-2xl border">
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Avg Health</p>
                        <p className={`text-2xl font-black ${selectedCategory.avgHealth < 80 ? 'text-rose-500' : 'text-emerald-500'}`}>{selectedCategory.avgHealth}%</p>
                      </div>
                      <div className="bg-white dark:bg-black/20 p-4 rounded-2xl border">
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Uptime Rate</p>
                        <p className="text-2xl font-black text-blue-500">{selectedCategory.uptime || '98%'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold flex items-center gap-2">
                        <Database className="h-4 w-4 text-primary" /> Included Components
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCategory.sub.split(', ').map((item: string) => (
                          <Badge key={item} variant="secondary" className="px-3 py-1 rounded-lg bg-muted text-foreground border-none">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t space-y-4">
                      <h4 className="text-sm font-bold flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-primary" /> Operational Insights
                      </h4>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Maintenance Compliance</span>
                            <span className="font-bold">98.2%</span>
                          </div>
                          <div className="h-1.5 w-full bg-muted rounded-full">
                            <div className="h-full bg-primary w-[98.2%]" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Failure Incident Rate</span>
                            <span className="font-bold">0.4%</span>
                          </div>
                          <div className="h-1.5 w-full bg-muted rounded-full">
                            <div className="h-full bg-blue-500 w-[4%]" />
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground italic leading-relaxed pt-2">
                        Assets in this category are critical for tech park operations. Most tasks for {selectedCategory.name} follow the {selectedCategory.priority} priority protocol and are audited monthly for safety compliance.
                      </p>
                    </div>
                  </div>
                  
                  <DialogFooter className="bg-muted/30 p-4 gap-2">
                    <Button variant="outline" onClick={() => setSelectedCategory(null)} className="rounded-xl flex-1">Close Analysis</Button>
                    <Button className="rounded-xl flex-1 gap-2">
                      View Asset List <ArrowRight className="h-4 w-4" />
                    </Button>
                  </DialogFooter>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  )
}
