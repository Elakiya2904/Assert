
"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Plus, Users, Settings, Loader2 } from "lucide-react"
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

export default function DepartmentMasterPage() {
  const db = useFirestore()
  const deptsRef = useMemo(() => (db ? collection(db, "departments") : null), [db])
  const { data: depts, loading } = useCollection(deptsRef)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    lead: "",
    staff: 0,
    assets: 0
  })

  const handleAddDept = () => {
    if (!db) return
    const newDept = {
      ...formData,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "departments"), newDept)
      .then(() => {
        setIsDialogOpen(false)
        setFormData({ name: "", lead: "", staff: 0, assets: 0 })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "departments",
          operation: "create",
          requestResourceData: newDept,
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const defaultDepts = [
    { name: "Facilities Management", lead: "Sarah Miller", staff: 12, assets: 250 },
    { name: "Electrical & Power", lead: "Robert Chen", staff: 8, assets: 68 },
    { name: "Network Operations", lead: "Kevin Vough", staff: 6, assets: 55 },
    { name: "Security & Safety", lead: "Elena Rodriguez", staff: 6, assets: 95 },
  ]

  const displayData = depts && depts.length > 0 ? depts : defaultDepts

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Building2 className="h-8 w-8 text-primary" /> Department Master
              </h2>
              <p className="text-muted-foreground">Manage organizational units and staff allocation.</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> Add Department
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-3xl">
                <DialogHeader>
                  <DialogTitle>New Department</DialogTitle>
                  <DialogDescription>Create a new cost center or functional unit.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="d-name">Dept Name</Label>
                    <Input id="d-name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="d-lead">Dept Lead</Label>
                    <Input id="d-lead" value={formData.lead} onChange={(e) => setFormData({...formData, lead: e.target.value})} className="rounded-xl" />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddDept} className="rounded-xl w-full">Save Department</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {loading ? (
              <div className="col-span-full flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : displayData.map((d: any, idx: number) => (
              <Card key={d.id || idx} className="glass-card border-none">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{d.name}</h3>
                      <p className="text-sm text-muted-foreground">Lead: {d.lead}</p>
                    </div>
                    <Button variant="ghost" size="icon"><Settings className="h-4 w-4" /></Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t pt-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">{d.staff} Team Members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">{d.assets} Assets Managed</span>
                    </div>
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
