
"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Search, ClipboardList, Download, FileText, Sparkles } from "lucide-react";
import { PRESCRIPTIONS, PATIENTS } from "@/lib/db";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getPrescriptionExplanation, type PrescriptionExplanationOutput } from "@/ai/flows/prescription-explanation-flow";
import { Loader2 } from "lucide-react";

export default function PrescriptionsPage() {
  const [explainingId, setExplainingId] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<PrescriptionExplanationOutput | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleExplain = async (id: string) => {
    const rx = PRESCRIPTIONS.find(p => p.id === id);
    if (!rx) return;

    setExplainingId(id);
    setExplanation(null);

    try {
      const result = await getPrescriptionExplanation({
        medicines: rx.medicines,
        instructions: rx.instructions,
        requestUrduExplanation: true
      });
      setExplanation(result);
    } catch (e) {
      console.error(e);
    } finally {
      setExplainingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <ClipboardList className="w-8 h-8 text-primary" />
            Prescription Records
          </h1>
          <p className="text-muted-foreground">Generate, view and explain medical prescriptions.</p>
        </div>
        <Button className="gap-2 bg-primary">
          <PlusCircle className="w-4 h-4" />
          Create New Prescription
        </Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="bg-muted/10">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Filter by patient or medicine..." className="pl-10" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/20">
                <TableHead>Patient</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Medicines</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PRESCRIPTIONS.map((rx) => {
                const patient = PATIENTS.find(p => p.id === rx.patientId);
                return (
                  <TableRow key={rx.id}>
                    <TableCell className="font-semibold">{patient?.name}</TableCell>
                    <TableCell>
                      {mounted ? new Date(rx.createdAt).toLocaleDateString() : '...'}
                    </TableCell>
                    <TableCell className="max-w-xs truncate text-muted-foreground">
                      {rx.medicines.join(', ')}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="gap-2 text-primary border-primary/20 hover:bg-primary/5"
                              onClick={() => handleExplain(rx.id)}
                            >
                              <Sparkles className="w-4 h-4" />
                              AI Guide
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-primary" />
                                Patient Guidance: {patient?.name}
                              </DialogTitle>
                              <DialogDescription>
                                AI-generated simple explanations and lifestyle advice for this prescription.
                              </DialogDescription>
                            </DialogHeader>
                            
                            {!explanation ? (
                              <div className="flex flex-col items-center justify-center py-12">
                                <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
                                <p>Synthesizing patient-friendly guide...</p>
                              </div>
                            ) : (
                              <div className="space-y-6 py-4">
                                <section className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                                  <h4 className="font-bold text-primary mb-2">Simple Explanation</h4>
                                  <p className="text-sm leading-relaxed">{explanation.simpleExplanation}</p>
                                </section>

                                {explanation.urduExplanation && (
                                  <section className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                                    <h4 className="font-bold text-emerald-700 mb-2">Urdu Summary (خلاصہ)</h4>
                                    <p className="text-lg leading-relaxed text-right font-medium" dir="rtl">{explanation.urduExplanation}</p>
                                  </section>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase">Lifestyle Recommendations</h4>
                                    <ul className="space-y-1">
                                      {explanation.lifestyleRecommendations.map((item, i) => (
                                        <li key={i} className="text-sm flex gap-2">
                                          <span className="text-primary">•</span> {item}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div className="space-y-2">
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase">Preventive Advice</h4>
                                    <ul className="space-y-1">
                                      {explanation.preventiveAdvice.map((item, i) => (
                                        <li key={i} className="text-sm flex gap-2">
                                          <span className="text-secondary">•</span> {item}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <FileText className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
