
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
import { Search, Plus, Filter, MoreHorizontal, Tag, MapPin, Loader2 } from "lucide-react"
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
  { id: "mock-1", assetId: "AST-8812", name: "Main HVAC Chiller Unit", category: "HVAC", location: "Sector A - Plant Room", status: "Active", healthScore: 84 },
  { id: "mock-2", assetId: "AST-4421", name: "Backup Diesel Generator", category: "Electrical", location: "Basement 2", status: "Under Maintenance", healthScore: 42 },
  { id: "mock-3", assetId: "AST-9023", name: "Access Control Server", category: "Security", location: "Data Center - Rack 4", status: "Active", healthScore: 98 },
]

export default function AssetMasterPage() {
  const db = useFirestore()
  const assetsRef = useMemo(() => (db ? collection(db, "assets") : null), [db])
  const { data: assets, loading } = useCollection(assetsRef)
  
  const [isDialogOpen, setIsDialogOpen] = useState(false)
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
              <p className="text-muted-foreground">Detailed inventory of facility assets.</p>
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
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground mr-2">
                    {loading ? "Loading..." : `${displayAssets.length} Total Assets`}
                  </span>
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
                    <TableRow key={asset.id} className="hover:bg-primary/5 border-muted/20">
                      <TableCell><Checkbox className="rounded-md" /></TableCell>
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
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuItem>View History</DropdownMenuItem>
                            <DropdownMenuItem>Edit Details</DropdownMenuItem>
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
        </main>
      </div>
    </div>
  )
}
