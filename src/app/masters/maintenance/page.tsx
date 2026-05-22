
"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShieldCheck, Plus, Clock, AlertTriangle, Loader2 } from "lucide-react"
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

export default function MaintenanceProfilesPage() {
  const db = useFirestore()
  const profilesRef = useMemo(() => (db ? collection(db, "maintenance_profiles") : null), [db])
  const { data: profiles, loading } = useCollection(profilesRef)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    interval: "Monthly",
    category: ""
  })

  const handleAddProfile = () => {
    if (!db) return
    const newProfile = {
      ...formData,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "maintenance_profiles"), newProfile)
      .then(() => {
        setIsDialogOpen(false)
        setFormData({ name: "", interval: "Monthly", category: "" })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "maintenance_profiles",
          operation: "create",
          requestResourceData: newProfile,
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const defaultProfiles = [
    { name: "Critical Life Safety", interval: "Weekly", category: "Fire & Safety", color: "text-rose-600 bg-rose-50" },
    { name: "Standard Electrical", interval: "Monthly", category: "Electrical Assets", color: "text-amber-600 bg-amber-50" },
    { name: "IT Infrastructure", interval: "Quarterly", category: "Network", color: "text-blue-600 bg-blue-50" },
    { name: "HVAC Peak Performance", interval: "Bi-Weekly", category: "HVAC Systems", color: "text-emerald-600 bg-emerald-50" },
  ]

  const displayData = profiles && profiles.length > 0 ? profiles : defaultProfiles

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <ShieldCheck className="h-8 w-8 text-primary" /> Maintenance Profiles
              </h2>
              <p className="text-muted-foreground">Define inspection frequencies and task templates.</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> New Profile
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Add Template</DialogTitle>
                  <DialogDescription>Create a reusable maintenance schedule.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="p-name">Profile Name</Label>
                    <Input id="p-name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="p-interval">Check Interval</Label>
                    <Select value={formData.interval} onValueChange={(val) => setFormData({...formData, interval: val})}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Weekly">Weekly</SelectItem>
                        <SelectItem value="Bi-Weekly">Bi-Weekly</SelectItem>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddProfile} className="rounded-xl w-full">Save Profile</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              <div className="col-span-full flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : displayData.map((p: any, idx: number) => (
              <Card key={p.id || idx} className="glass-card border-none">
                <CardContent className="pt-6">
                  <div className={`p-2 w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${p.color || 'bg-primary/10 text-primary'}`}>
                    <Clock className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.category || 'Facility Asset'}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <AlertTriangle className="h-3 w-3 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-widest">{p.interval} Checks</span>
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
