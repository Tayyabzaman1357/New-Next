"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Stethoscope, Loader2, AlertCircle, CheckCircle2, Info } from "lucide-react";
import { doctorSymptomAnalysis, type DoctorSymptomAnalysisOutput } from "@/ai/flows/symptom-analysis-flow";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

export default function AISymptomCheck() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DoctorSymptomAnalysisOutput | null>(null);

  const [formData, setFormData] = useState({
    symptoms: "",
    age: 30,
    gender: "male" as 'male' | 'female' | 'other',
    history: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const analysis = await doctorSymptomAnalysis(formData);
      setResult(analysis);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "There was an error communicating with the AI. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-emerald-500 bg-emerald-50 border-emerald-200';
      case 'medium': return 'text-amber-500 bg-amber-50 border-amber-200';
      case 'high': return 'text-orange-500 bg-orange-50 border-orange-200';
      case 'critical': return 'text-red-500 bg-red-50 border-red-200';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Stethoscope className="w-8 h-8 text-primary" />
          Smart Symptom Analysis
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Enter patient clinical observations to receive AI-powered insights on potential conditions and risk assessment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Patient Assessment Form</CardTitle>
            <CardDescription>All fields are required for accurate analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input 
                    id="age" 
                    type="number" 
                    value={formData.age} 
                    onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select 
                    value={formData.gender} 
                    onValueChange={v => setFormData({...formData, gender: v as any})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="history">Medical History</Label>
                <Input 
                  id="history" 
                  placeholder="e.g. Hypertension, Smoker, Allergic to Penicillin" 
                  value={formData.history}
                  onChange={e => setFormData({...formData, history: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="symptoms">Current Symptoms</Label>
                <Textarea 
                  id="symptoms" 
                  className="min-h-[150px]" 
                  placeholder="Describe symptoms in detail, duration, and severity..."
                  value={formData.symptoms}
                  onChange={e => setFormData({...formData, symptoms: e.target.value})}
                />
              </div>

              <Button type="submit" className="w-full h-12 gap-2" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Clinical Data...
                  </>
                ) : (
                  <>
                    <Stethoscope className="w-5 h-5" />
                    Generate AI Assessment
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {!result && !loading && (
            <Card className="border-dashed border-2 bg-muted/20 flex flex-col items-center justify-center p-12 text-center h-full">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm">
                <Info className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-muted-foreground">No Analysis Yet</h3>
              <p className="text-sm text-muted-foreground/80 max-w-xs">
                Complete the form on the left to see AI-generated clinical insights.
              </p>
            </Card>
          )}

          {loading && (
            <Card className="border-none shadow-sm animate-pulse flex flex-col items-center justify-center p-12 text-center h-full">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-muted-foreground">Consulting medical knowledge base...</p>
            </Card>
          )}

          {result && (
            <Card className="border-none shadow-lg border-primary/10 overflow-hidden">
              <div className="bg-primary/5 p-6 border-b flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Clinical Assessment</h3>
                  <p className="text-sm text-muted-foreground">AI-Generated Insights</p>
                </div>
                <Badge className={cn("px-3 py-1 text-sm border", getRiskColor(result.riskLevel))}>
                  {result.riskLevel.toUpperCase()} RISK
                </Badge>
              </div>
              <CardContent className="p-6 space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-muted-foreground uppercase mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Possible Conditions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.possibleConditions.map((c, i) => (
                      <Badge key={i} variant="secondary" className="bg-white border text-foreground font-medium">{c}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-muted-foreground uppercase mb-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                    Suggested Tests
                  </h4>
                  <ul className="space-y-2">
                    {result.suggestedTests.map((t, i) => (
                      <li key={i} className="text-sm flex items-center gap-3 bg-muted/40 p-3 rounded-lg border">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-muted/30 rounded-xl border border-border">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2">Assessment Explanation</h4>
                  <p className="text-sm leading-relaxed text-foreground/80 italic">
                    "{result.explanation}"
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-muted-foreground bg-amber-50 p-2 rounded border border-amber-100">
                  <AlertCircle className="w-3 h-3 text-amber-500" />
                  Note: This is an AI tool for clinical support. It does not replace medical diagnosis.
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}