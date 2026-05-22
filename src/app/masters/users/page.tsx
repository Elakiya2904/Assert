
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
import { Search, Plus, Filter, MoreHorizontal, Mail, Shield, Building, Loader2 } from "lucide-react"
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

const MOCK_USERS = [
  { id: "u-1", name: "Sarah Miller", email: "s.miller@techpark.com", role: "Admin", department: "Operations", status: "Active", joinDate: "2023-01-15T10:00:00Z" },
  { id: "u-2", name: "Robert Chen", email: "r.chen@techpark.com", role: "Technician", department: "Electrical", status: "Active", joinDate: "2023-03-22T08:30:00Z" },
  { id: "u-3", name: "Elena Rodriguez", email: "e.rod@techpark.com", role: "Manager", department: "Facilities", status: "On Leave", joinDate: "2022-11-05T14:15:00Z" },
]

export default function UserMasterPage() {
  const db = useFirestore()
  const usersRef = useMemo(() => (db ? collection(db, "users") : null), [db])
  const { data: users, loading } = useCollection(usersRef)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Staff",
    department: "",
    status: "Active"
  })

  const handleAddUser = () => {
    if (!db) return
    const newUser = {
      ...formData,
      joinDate: new Date().toISOString(),
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "users"), newUser)
      .then(() => {
        setIsDialogOpen(false)
        setFormData({ name: "", email: "", role: "Staff", department: "", status: "Active" })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "users",
          operation: "create",
          requestResourceData: newUser,
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const handleDeleteUser = (id: string) => {
    if (!db) return
    deleteDoc(doc(db, "users", id))
      .catch(async () => {
        const permissionError = new FirestorePermissionError({
          path: `users/${id}`,
          operation: "delete",
        })
        errorEmitter.emit("permission-error", permissionError)
      })
  }

  const displayUsers = users && users.length > 0 ? [...users, ...MOCK_USERS] : MOCK_USERS

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">User Master</h2>
              <p className="text-muted-foreground">Manage system access, roles, and department assignments.</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> Add User
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Add New User</DialogTitle>
                  <DialogDescription>
                    Create a new system user with specific roles and permissions.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="rounded-xl" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="role">Role</Label>
                      <Select value={formData.role} onValueChange={(val) => setFormData({...formData, role: val})}>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Admin">Admin</SelectItem>
                          <SelectItem value="Technician">Technician</SelectItem>
                          <SelectItem value="Manager">Manager</SelectItem>
                          <SelectItem value="Staff">Staff</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="dept">Department</Label>
                      <Input id="dept" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className="rounded-xl" />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddUser} className="rounded-xl w-full">Save User</Button>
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
                      placeholder="Search users..."
                      className="pl-8 rounded-xl border-muted/50 focus-visible:ring-primary/20"
                    />
                  </div>
                  <Button variant="outline" size="icon" className="rounded-xl">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground mr-2">
                    {loading ? "Loading..." : `${displayUsers.length} results`}
                  </span>
                </div>
              </div>
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 border-b hover:bg-muted/30">
                    <TableHead className="w-[50px]"><Checkbox className="rounded-md" /></TableHead>
                    <TableHead>User Details</TableHead>
                    <TableHead>Role & Dept</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Join Date</TableHead>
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
                  ) : displayUsers.map((user: any) => (
                    <TableRow key={user.id} className="hover:bg-primary/5 border-muted/20">
                      <TableCell><Checkbox className="rounded-md" /></TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">{user.name}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" /> {user.email}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium flex items-center gap-1">
                            <Shield className="h-3 w-3 text-primary" /> {user.role}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Building className="h-3 w-3" /> {user.department}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={
                            user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                            user.status === 'On Leave' ? 'bg-amber-100 text-amber-700' : 
                            'bg-muted text-muted-foreground'
                          }
                        >
                          {user.status || 'Active'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {user.joinDate ? new Date(user.joinDate).toLocaleDateString() : 'N/A'}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuItem>Edit User</DropdownMenuItem>
                            <DropdownMenuItem>Reset Password</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteUser(user.id)}>Deactivate</DropdownMenuItem>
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
