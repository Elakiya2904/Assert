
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
} from "@/components/ui/chart"

const lineData = [
  { month: "Jan", completed: 45, pending: 12 },
  { month: "Feb", completed: 52, pending: 8 },
  { month: "Mar", completed: 48, pending: 15 },
  { month: "Apr", completed: 61, pending: 10 },
  { month: "May", completed: 55, pending: 5 },
  { month: "Jun", completed: 67, pending: 7 },
]

const pieData = [
  { name: "HVAC", value: 400 },
  { name: "Electrical", value: 300 },
  { name: "Plumbing", value: 200 },
  { name: "Security", value: 150 },
  { name: "IT Systems", value: 250 },
]

const COLORS = ["#14B8A6", "#0D9488", "#0F766E", "#115E59", "#134E4A"]

export function MaintenanceTrendChart() {
  return (
    <ChartContainer
      config={{
        completed: { label: "Completed", color: "hsl(var(--primary))" },
        pending: { label: "Pending", color: "hsl(var(--destructive))" },
      }}
      className="h-[300px] w-full"
    >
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
    <div className="h-[300px] w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
