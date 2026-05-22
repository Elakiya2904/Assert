"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Plus, MoreVertical, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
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
import { useCollection, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

export default function LocationMasterPage() {
  const db = useFirestore()
  const locationsRef = useMemo(() => (db ? collection(db, "locations") : null), [db])
  const { data: locations, loading } = useCollection(locationsRef)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    type: "Building",
    assetCount: 0
  })

  const handleAddLocation = () => {
    if (!db) return
    const newLoc = {
      ...formData,
      id: `LOC-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "locations"), newLoc)
      .then(() => {
        setIsDialogOpen(false)
        setFormData({ name: "", type: "Building", assetCount: 0 })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "locations",
          operation: "create",
          requestResourceData: newLoc,
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const defaultLocations = [
    { id: "LOC-A", name: "Sector A - Main Block", type: "Building", assetCount: 145 },
    { id: "LOC-B", name: "Sector B - R&D Wing", type: "Building", assetCount: 98 },
    { id: "LOC-C", name: "Sector C - Logistics", type: "Building", assetCount: 56 },
    { id: "LOC-D", name: "Sector D - Data Center", type: "Building", assetCount: 100 },
  ]

  const displayData = locations && locations.length > 0 ? locations : defaultLocations

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <MapPin className="h-8 w-8 text-primary" /> Location Master
              </h2>
              <p className="text-muted-foreground">Manage park sectors, buildings, and rooms.</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> Add Location
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Add New Location</DialogTitle>
                  <DialogDescription>Define a new physical zone within the Tech Park.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="loc-name">Location Name</Label>
                    <Input id="loc-name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="loc-type">Type</Label>
                    <Input id="loc-type" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} className="rounded-xl" placeholder="Building / Floor / Room" />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddLocation} className="rounded-xl w-full">Save Location</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              <div className="col-span-full flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : displayData.map((loc: any) => (
              <Card key={loc.id} className="glass-card border-none relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button>
                </div>
                <CardContent className="pt-6">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{loc.id}</span>
                  <h3 className="text-xl font-bold mt-1">{loc.name}</h3>
                  <Badge variant="secondary" className="mt-2">{loc.type}</Badge>
                  <div className="mt-6 flex items-center justify-between border-t pt-4">
                    <span className="text-sm text-muted-foreground">Managed Assets</span>
                    <span className="text-lg font-bold">{loc.assetCount || 0}</span>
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
