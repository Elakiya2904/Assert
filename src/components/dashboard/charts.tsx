
"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Activity } from "lucide-react"

const lineData = [
  { month: "Jan", completed: 45, pending: 12 },
  { month: "Feb", completed: 52, pending: 8 },
  { month: "Mar", completed: 48, pending: 15 },
  { month: "Apr", completed: 61, pending: 10 },
  { month: "May", completed: 55, pending: 5 },
  { month: "Jun", completed: 67, pending: 7 },
]

const pieData = [
  { name: "Electrical Assets", value: 68 },
  { name: "HVAC Systems", value: 42 },
  { name: "Network & IT Infrastructure", value: 55 },
  { name: "Security Systems", value: 47 },
  { name: "Fire & Safety Equipment", value: 30 },
  { name: "Elevators & Escalators", value: 12 },
  { name: "Surveillance Equipment", value: 18 },
  { name: "Lighting Systems", value: 40 },
  { name: "Water Management Systems", value: 20 },
  { name: "Parking Infrastructure", value: 15 },
  { name: "Facility Equipment", value: 14 },
  { name: "Communication Systems", value: 10 },
  { name: "Renewable Energy Assets", value: 8 },
  { name: "Smart IoT Devices", value: 15 },
  { name: "Miscellaneous Assets", value: 5 },
]

const COLORS = [
  "#0d9488", "#0891b2", "#0284c7", "#ca8a04", "#ea580c", 
  "#7c3aed", "#db2777", "#dc2626", "#16a34a", "#2563eb",
  "#0f766e", "#fbbf24", "#38bdf8", "#64748b", "#94a3b8"
]

const trendConfig = {
  completed: { label: "Completed", color: "hsl(var(--primary))" },
  pending: { label: "Pending", color: "hsl(var(--destructive))" },
} satisfies ChartConfig

const distributionConfig = {
  value: { label: "Assets" },
} satisfies ChartConfig

export function MaintenanceTrendChart() {
  return (
    <ChartContainer config={trendConfig} className="h-[300px] w-full">
      <LineChart data={lineData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
        <XAxis 
          dataKey="month" 
          stroke="hsl(var(--muted-foreground))" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
        />
        <YAxis 
          stroke="hsl(var(--muted-foreground))" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line 
          type="monotone" 
          dataKey="completed" 
          stroke="var(--color-completed)" 
          strokeWidth={3} 
          dot={{ r: 4, fill: "var(--color-completed)" }} 
          activeDot={{ r: 6 }} 
        />
        <Line 
          type="monotone" 
          dataKey="pending" 
          stroke="var(--color-pending)" 
          strokeWidth={3} 
          dot={{ r: 4, fill: "var(--color-pending)" }} 
          activeDot={{ r: 6 }} 
        />
      </LineChart>
    </ChartContainer>
  )
}

export function AssetCategoryChart() {
  return (
    <ChartContainer config={distributionConfig} className="h-[300px] w-full">
      <PieChart>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={2}
          dataKey="value"
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Legend 
          layout="vertical" 
          align="right" 
          verticalAlign="middle" 
          wrapperStyle={{ fontSize: '10px' }}
        />
      </PieChart>
    </ChartContainer>
  )
}

export function HealthWidget() {
  const categories = [
    { name: "Electrical", score: 88 },
    { name: "HVAC", score: 72 },
    { name: "Network", score: 95 },
    { name: "Security", score: 82 },
    { name: "Elevators", score: 65 },
  ]

  return (
    <Card className="glass-card border-none">
      <CardHeader>
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          Health Score Averages
        </CardTitle>
        <CardDescription>Top system performance metrics.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {categories.map((cat) => (
          <div key={cat.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">{cat.name}</span>
              <span className={cat.score < 70 ? "text-rose-500 font-bold" : "text-emerald-500 font-bold"}>
                {cat.score}%
              </span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all ${cat.score < 70 ? "bg-rose-500" : "bg-emerald-500"}`} 
                style={{ width: `${cat.score}%` }} 
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
