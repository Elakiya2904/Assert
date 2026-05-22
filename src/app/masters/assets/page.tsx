
"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Filter, MoreHorizontal, Tag, MapPin, Loader2, Calendar, ShieldCheck, Activity, History } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCollection, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp, doc, deleteDoc } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

const MOCK_ASSETS = [
  { id: "mock-1", assetId: "AST-8812", name: "Main HVAC Chiller Unit", category: "HVAC", location: "Sector A - Plant Room", status: "Active", healthScore: 84, vendor: "EcoCooling Solutions", installationDate: "2022-05-12", warranty: "2025-05-12", lastService: "2023-09-15" },
  { id: "mock-2", assetId: "AST-4421", name: "Backup Diesel Generator", category: "Electrical", location: "Basement 2", status: "Under Maintenance", healthScore: 42, vendor: "PowerGrid Services", installationDate: "2021-11-20", warranty: "2024-11-20", lastService: "2023-10-01" },
  { id: "mock-3", assetId: "AST-9023", name: "Access Control Server", category: "Security", location: "Data Center - Rack 4", status: "Active", healthScore: 98, vendor: "NetSecure Systems", installationDate: "2023-01-10", warranty: "2026-01-10", lastService: "2023-10-10" },
]

export default function AssetMasterPage() {
  const db = useFirestore()
  const assetsRef = useMemo(() => (db ? collection(db, "assets") : null), [db])
  const { data: assets, loading } = useCollection(assetsRef)
  
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    location: "",
    status: "Active",
    healthScore: 100,
    assetId: ""
  })

  const handleAddAsset = () => {
    if (!db) return
    const assetId = `AST-${Math.floor(1000 + Math.random() * 9000)}`
    const newAsset = {
      ...formData,
      assetId: formData.assetId || assetId,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "assets"), newAsset)
      .then(() => {
        setIsDialogOpen(false)
        setFormData({ name: "", category: "", location: "", status: "Active", healthScore: 100, assetId: "" })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "assets",
          operation: "create",
          requestResourceData: newAsset,
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const handleDeleteAsset = (id: string) => {
    if (!db) return
    deleteDoc(doc(db, "assets", id))
      .catch(async () => {
        const permissionError = new FirestorePermissionError({
          path: `assets/${id}`,
          operation: "delete",
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const displayAssets = assets && assets.length > 0 ? [...assets, ...MOCK_ASSETS] : MOCK_ASSETS

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">Asset Master</h2>
              <p className="text-muted-foreground">Central repository for all {displayAssets.length} tech park assets.</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> New Asset
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Register New Asset</DialogTitle>
                  <DialogDescription>
                    Add a new facility asset to the Tech Park inventory.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Asset Name</Label>
                    <Input id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="category">Category</Label>
                      <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Electrical">Electrical</SelectItem>
                          <SelectItem value="HVAC">HVAC</SelectItem>
                          <SelectItem value="Network">Network</SelectItem>
                          <SelectItem value="Security">Security</SelectItem>
                          <SelectItem value="Fire">Fire & Safety</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="rounded-xl" />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddAsset} className="rounded-xl w-full">Save Asset</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="glass-card border-none">
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 gap-4 border-b">
                <div className="flex flex-1 items-center gap-4">
                  <div className="relative flex-1 max-w-[400px]">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search assets by name, ID, or category..."
                      className="pl-8 rounded-xl border-muted/50 focus-visible:ring-primary/20"
                    />
                  </div>
                  <Button variant="outline" size="icon" className="rounded-xl">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 border-b hover:bg-muted/30">
                    <TableHead className="w-[50px]"><Checkbox className="rounded-md" /></TableHead>
                    <TableHead>Asset Details</TableHead>
                    <TableHead>Category & Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Health</TableHead>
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
                  ) : displayAssets.map((asset: any) => (
                    <TableRow key={asset.id} className="hover:bg-primary/5 border-muted/20 cursor-pointer" onClick={() => setSelectedAsset(asset)}>
                      <TableCell onClick={(e) => e.stopPropagation()}><Checkbox className="rounded-md" /></TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">{asset.name}</span>
                          <span className="text-xs text-muted-foreground uppercase">{asset.assetId || asset.id}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium flex items-center gap-1">
                            <Tag className="h-3 w-3 text-primary" /> {asset.category}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {asset.location}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={
                            asset.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                            asset.status === 'Under Maintenance' ? 'bg-blue-100 text-blue-700' : 
                            asset.status === 'Critical' ? 'bg-rose-100 text-rose-700' :
                            'bg-muted text-muted-foreground'
                          }
                        >
                          {asset.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${asset.healthScore < 40 ? 'bg-rose-500' : asset.healthScore < 70 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${asset.healthScore}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold">{asset.healthScore}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuItem onClick={() => setSelectedAsset(asset)}>View Full Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit Specs</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteAsset(asset.id)}>Decommission</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Dialog open={!!selectedAsset} onOpenChange={() => setSelectedAsset(null)}>
            <DialogContent className="sm:max-w-[700px] rounded-3xl p-0 overflow-hidden">
              {selectedAsset && (
                <div className="flex flex-col">
                  <div className="bg-primary/10 p-6 border-b">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">{selectedAsset.assetId}</span>
                      <Badge className="bg-primary text-white">{selectedAsset.status}</Badge>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{selectedAsset.name}</h3>
                    <p className="text-muted-foreground flex items-center gap-2 mt-1">
                      <MapPin className="h-4 w-4" /> {selectedAsset.location}
                    </p>
                  </div>
                  
                  <div className="p-6 grid grid-cols-3 gap-6">
                    <Card className="border-none shadow-none bg-muted/30">
                      <CardContent className="p-4 text-center">
                        <Activity className="h-5 w-5 mx-auto mb-2 text-primary" />
                        <p className="text-xs text-muted-foreground uppercase font-bold">Health Score</p>
                        <p className={`text-2xl font-black ${selectedAsset.healthScore < 50 ? 'text-rose-600' : 'text-emerald-600'}`}>{selectedAsset.healthScore}%</p>
                      </CardContent>
                    </Card>
                    <Card className="border-none shadow-none bg-muted/30">
                      <CardContent className="p-4 text-center">
                        <ShieldCheck className="h-5 w-5 mx-auto mb-2 text-primary" />
                        <p className="text-xs text-muted-foreground uppercase font-bold">Warranty</p>
                        <p className="text-sm font-bold mt-1">{selectedAsset.warranty || 'N/A'}</p>
                      </CardContent>
                    </Card>
                    <Card className="border-none shadow-none bg-muted/30">
                      <CardContent className="p-4 text-center">
                        <History className="h-5 w-5 mx-auto mb-2 text-primary" />
                        <p className="text-xs text-muted-foreground uppercase font-bold">Last Service</p>
                        <p className="text-sm font-bold mt-1">{selectedAsset.lastService || 'N/A'}</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="px-6 pb-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground font-bold uppercase">Vendor Partner</p>
                        <p className="text-sm font-medium">{selectedAsset.vendor || 'In-house Team'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground font-bold uppercase">Installation Date</p>
                        <p className="text-sm font-medium">{selectedAsset.installationDate || 'N/A'}</p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" /> Operational History
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full bg-emerald-500" />
                          <div className="flex-1 text-xs">
                            <span className="font-bold">Quarterly PM Completed</span>
                            <span className="text-muted-foreground block">Oct 15, 2023 • No issues found</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full bg-amber-500" />
                          <div className="flex-1 text-xs">
                            <span className="font-bold">Sensor Recalibration</span>
                            <span className="text-muted-foreground block">Aug 02, 2023 • Routine maintenance</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <DialogFooter className="bg-muted/30 p-4">
                    <Button variant="outline" onClick={() => setSelectedAsset(null)} className="rounded-xl">Close</Button>
                    <Button className="rounded-xl">Schedule Maintenance</Button>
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
