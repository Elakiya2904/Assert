
"use client"

import { useMemo } from "react"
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
import { Search, Plus, Filter, MoreHorizontal, Tag, MapPin } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCollection, useFirestore } from "@/firebase"
import { collection } from "firebase/firestore"

export default function AssetMasterPage() {
  const db = useFirestore()
  const assetsRef = useMemo(() => (db ? collection(db, "assets") : null), [db])
  const { data: assets, loading } = useCollection(assetsRef)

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
            <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4" /> New Asset
            </Button>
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
                    {loading ? "Loading..." : `${assets?.length || 0} Total Assets`}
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
                  {assets?.map((asset) => (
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
                            <DropdownMenuItem>Schedule Task</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Decommission</DropdownMenuItem>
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
