
"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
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
  { name: "Electrical", value: 68 },
  { name: "HVAC", value: 42 },
  { name: "Network & IT", value: 55 },
  { name: "Security", value: 47 },
  { name: "Fire & Safety", value: 30 },
  { name: "Elevators", value: 12 },
  { name: "Surveillance", value: 18 },
  { name: "Lighting", value: 40 },
  { name: "Water Mgmt", value: 20 },
  { name: "Parking", value: 15 },
  { name: "Facility Eq", value: 14 },
  { name: "Communication", value: 10 },
  { name: "Renewable", value: 8 },
  { name: "Smart IoT", value: 15 },
  { name: "Misc", value: 5 },
]

const chartConfig = {
  completed: { label: "Completed", color: "hsl(var(--primary))" },
  pending: { label: "Pending", color: "hsl(var(--destructive))" },
} satisfies ChartConfig

const pieConfig = {
  value: { label: "Assets" },
} satisfies ChartConfig

const COLORS = [
  "hsl(171 77% 40%)", "hsl(190 80% 45%)", "hsl(210 70% 50%)", 
  "hsl(45 90% 60%)", "hsl(15 85% 60%)", "hsl(280 60% 50%)",
  "hsl(320 60% 50%)", "hsl(10 70% 50%)", "hsl(120 60% 40%)",
  "hsl(220 70% 50%)", "hsl(160 60% 45%)", "hsl(40 80% 55%)",
  "hsl(180 70% 40%)", "hsl(0 0% 50%)", "hsl(200 50% 40%)"
]

export function MaintenanceTrendChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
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
          stroke="hsl(var(--primary))" 
          strokeWidth={3} 
          dot={{ r: 4, fill: "hsl(var(--primary))" }} 
          activeDot={{ r: 6 }} 
        />
        <Line 
          type="monotone" 
          dataKey="pending" 
          stroke="hsl(var(--destructive))" 
          strokeWidth={3} 
          dot={{ r: 4, fill: "hsl(var(--destructive))" }} 
          activeDot={{ r: 6 }} 
        />
      </LineChart>
    </ChartContainer>
  )
}

export function AssetCategoryChart() {
  return (
    <ChartContainer config={pieConfig} className="h-[300px] w-full">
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
        <Legend layout="vertical" align="right" verticalAlign="middle" />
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
