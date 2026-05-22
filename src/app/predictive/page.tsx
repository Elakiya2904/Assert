
"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BrainCircuit, Loader2, Sparkles, CheckCircle2, AlertCircle } from "lucide-react"
import { predictiveMaintenanceSuggestion, type PredictiveMaintenanceSuggestionOutput } from "@/ai/flows/predictive-maintenance-suggestion"
import { toast } from "@/hooks/use-toast"

const SAMPLE_ASSETS = [
  { id: "A001", name: "HVAC Main Chiller", category: "HVAC", healthScore: 45, frequency: "Monthly" },
  { id: "A002", name: "Backup Generator B", category: "Electrical", healthScore: 82, frequency: "Quarterly" },
  { id: "A003", name: "Fire Pump #2", category: "Safety", healthScore: 30, frequency: "Monthly" },
]

export default function PredictivePage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PredictiveMaintenanceSuggestionOutput | null>(null)
  const [formData, setFormData] = useState({
    assetId: "A001",
    assetName: "HVAC Main Chiller",
    category: "HVAC",
    healthScore: 45,
    maintenanceFrequency: "Monthly",
  })

  const runAnalysis = async () => {
    setLoading(true)
    setResult(null)
    try {
      const output = await predictiveMaintenanceSuggestion(formData)
      setResult(output)
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Could not generate maintenance suggestion. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAssetSelect = (id: string) => {
    const asset = SAMPLE_ASSETS.find(a => a.id === id)
    if (asset) {
      setFormData({
        assetId: asset.id,
        assetName: asset.name,
        category: asset.category,
        healthScore: asset.healthScore,
        maintenanceFrequency: asset.frequency,
      })
    }
  }

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <TopNav />
        <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <BrainCircuit className="h-8 w-8 text-primary" />
              Predictive AI Maintenance Tool
            </h2>
            <p className="text-muted-foreground">Analyze asset health scores and history to predict failures before they happen.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="glass-card border-none h-fit">
              <CardHeader>
                <CardTitle>Asset Parameters</CardTitle>
                <CardDescription>Select or enter asset details for AI reasoning.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Quick Select Asset</Label>
                  <Select onValueChange={handleAssetSelect} defaultValue="A001">
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select an existing asset" />
                    </SelectTrigger>
                    <SelectContent>
                      {SAMPLE_ASSETS.map(asset => (
                        <SelectItem key={asset.id} value={asset.id}>{asset.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Asset Name</Label>
                    <Input 
                      value={formData.assetName} 
                      onChange={e => setFormData({...formData, assetName: e.target.value})} 
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Input 
                      value={formData.category} 
                      onChange={e => setFormData({...formData, category: e.target.value})} 
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Health Score (0-100)</Label>
                    <Input 
                      type="number"
                      value={formData.healthScore} 
                      onChange={e => setFormData({...formData, healthScore: parseInt(e.target.value)})} 
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Current Frequency</Label>
                    <Input 
                      value={formData.maintenanceFrequency} 
                      onChange={e => setFormData({...formData, maintenanceFrequency: e.target.value})} 
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <Button 
                  onClick={runAnalysis} 
                  disabled={loading}
                  className="w-full rounded-xl gap-2 shadow-lg shadow-primary/20"
                >
                  {loading ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Analyzing Health Data...</>
                  ) : (
                    <><Sparkles className="h-4 w-4" /> Generate AI Suggestion</>
                  )}
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {!result && !loading && (
                <div className="flex flex-col items-center justify-center h-full p-12 border-2 border-dashed rounded-3xl text-muted-foreground bg-muted/20">
                  <BrainCircuit className="h-16 w-16 mb-4 opacity-20" />
                  <p className="text-center">Configure asset parameters and run AI analysis to see predictive insights here.</p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center h-full p-12 space-y-4">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="text-lg font-medium animate-pulse">Consulting Predictive Models...</p>
                </div>
              )}

              {result && (
                <>
                  <Card className="glass-card border-none bg-primary/5">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-primary">
                        <AlertCircle className="h-5 w-5" />
                        Potential Failures Identified
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.potentialFailures.map((failure, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose-500" />
                            {failure}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="glass-card border-none">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        Suggested Maintenance Schedule
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed mb-4">{result.suggestedMaintenanceSchedule}</p>
                      <div className="p-4 rounded-xl bg-muted/50 text-xs text-muted-foreground border italic">
                        <strong>AI Reasoning:</strong> {result.reasoning}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
