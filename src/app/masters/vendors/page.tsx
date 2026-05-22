
"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Truck, Plus, Star, Phone, Loader2, MoreVertical, ShieldCheck } from "lucide-react"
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
import { collection, addDoc, serverTimestamp, doc, deleteDoc } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

export default function VendorMasterPage() {
  const db = useFirestore()
  const vendorsRef = useMemo(() => (db ? collection(db, "vendors") : null), [db])
  const { data: vendors, loading } = useCollection(vendorsRef)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    service: "",
    contact: "",
    status: "Active",
    rating: 5.0
  })

  const handleAddVendor = () => {
    if (!db) return
    const newVendor = {
      ...formData,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "vendors"), newVendor)
      .then(() => {
        setIsDialogOpen(false)
        setFormData({ name: "", service: "", contact: "", status: "Active", rating: 5.0 })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "vendors",
          operation: "create",
          requestResourceData: newVendor,
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const defaultVendors = [
    { name: "EcoCooling Solutions", service: "HVAC Maintenance", rating: 4.8, contact: "+1 888 200 100", status: "Primary" },
    { name: "PowerGrid Services", service: "Electrical / GenSets", rating: 4.5, contact: "+1 888 300 100", status: "Active" },
    { name: "NetSecure Systems", service: "IT & Surveillance", rating: 4.9, contact: "+1 888 400 100", status: "Primary" },
    { name: "FireGuard Pro", service: "Fire & Safety", rating: 4.2, contact: "+1 888 500 100", status: "Active" },
  ]

  const displayData = vendors && vendors.length > 0 ? vendors : defaultVendors

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Truck className="h-8 w-8 text-primary" /> Vendor Master
              </h2>
              <p className="text-muted-foreground">External service providers and maintenance contractors.</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> Add Vendor
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Register Vendor</DialogTitle>
                  <DialogDescription>Add a new service partner to the system.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="v-name">Vendor Name</Label>
                    <Input id="v-name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="v-service">Specialization</Label>
                    <Input id="v-service" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} className="rounded-xl" placeholder="e.g. Electrical, Plumbing" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="v-contact">Contact Info</Label>
                    <Input id="v-contact" value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})} className="rounded-xl" />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddVendor} className="rounded-xl w-full">Save Vendor</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="glass-card border-none">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 border-b">
                    <TableHead>Vendor Name</TableHead>
                    <TableHead>Specialization</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
                      </TableCell>
                    </TableRow>
                  ) : displayData.map((vendor: any, idx: number) => (
                    <TableRow key={vendor.id || idx} className="hover:bg-primary/5 border-muted/20">
                      <TableCell>
                        <div className="font-semibold">{vendor.name}</div>
                        <div className="text-xs text-primary font-medium flex items-center gap-1">
                          <ShieldCheck className="h-3 w-3" /> {vendor.status || 'Active'}
                        </div>
                      </TableCell>
                      <TableCell>{vendor.service}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-bold">{vendor.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm">
                          <Phone className="h-3 w-3" /> {vendor.contact}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" className="rounded-xl">View Contracts</Button>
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
