
"use client"

import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Tags, Settings2, Loader2 } from "lucide-react"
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

export default function CategoriesPage() {
  const db = useFirestore()
  const categoriesRef = useMemo(() => (db ? collection(db, "categories") : null), [db])
  const { data: categories, loading } = useCollection(categoriesRef)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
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

  const defaultCategories = [
    { name: "Electrical Assets", assetCount: 68, priority: "High" },
    { name: "HVAC Systems", assetCount: 42, priority: "Critical" },
    { name: "Network & IT Infrastructure", assetCount: 55, priority: "High" },
    { name: "Security Systems", assetCount: 47, priority: "Medium" },
    { name: "Fire & Safety Equipment", assetCount: 30, priority: "Critical" },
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
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="h-24 text-center">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
                      </TableCell>
                    </TableRow>
                  ) : displayData.map((cat: any, idx: number) => (
                    <TableRow key={cat.id || idx} className="hover:bg-primary/5 border-muted/20">
                      <TableCell className="font-semibold">{cat.name}</TableCell>
                      <TableCell>{cat.assetCount || 0} Assets</TableCell>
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
