
"use client"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Truck, Plus, Star, Phone } from "lucide-react"

const vendors = [
  { name: "EcoCooling Solutions", service: "HVAC Maintenance", rating: 4.8, contact: "+1 888 200 100", status: "Primary" },
  { name: "PowerGrid Services", service: "Electrical / GenSets", rating: 4.5, contact: "+1 888 300 100", status: "Active" },
  { name: "NetSecure Systems", service: "IT & Surveillance", rating: 4.9, contact: "+1 888 400 100", status: "Primary" },
  { name: "FireGuard Pro", service: "Fire & Safety", rating: 4.2, contact: "+1 888 500 100", status: "Active" },
]

export default function VendorMasterPage() {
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
            <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4" /> Add Vendor
            </Button>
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
                  {vendors.map((vendor) => (
                    <TableRow key={vendor.name} className="hover:bg-primary/5 border-muted/20">
                      <TableCell>
                        <div className="font-semibold">{vendor.name}</div>
                        <div className="text-xs text-primary font-medium">{vendor.status}</div>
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
