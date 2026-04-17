"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Search, ClipboardList, Download, FileText, Sparkles, Loader2, Info } from "lucide-react";
import { PRESCRIPTIONS, PATIENTS } from "@/lib/db";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getPrescriptionExplanation, type PrescriptionExplanationOutput } from "@/ai/flows/prescription-explanation-flow";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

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
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <ClipboardList className="w-8 h-8 text-primary" />
            Prescription Hub
          </h1>
          <p className="text-muted-foreground">Securely manage, print and explain medical prescriptions.</p>
        </div>
        <Button className="gap-2 bg-primary shadow-lg hover:shadow-xl transition-all h-11 px-6">
          <PlusCircle className="w-5 h-5" />
          Create New Order
        </Button>
      </div>

      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardHeader className="bg-muted/10 border-b py-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Filter by patient name or medication..." className="pl-10 h-11 bg-white" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30 border-none">
                <TableHead className="font-bold py-4 pl-6">Patient</TableHead>
                <TableHead className="font-bold">Issued Date</TableHead>
                <TableHead className="font-bold">Prescribed Medications</TableHead>
                <TableHead className="text-right font-bold pr-6">Patient Care</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PRESCRIPTIONS.map((rx) => {
                const patient = PATIENTS.find(p => p.id === rx.patientId);
                return (
                  <TableRow key={rx.id} className="hover:bg-primary/5 transition-colors border-b border-muted/50 last:border-0">
                    <TableCell className="py-5 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {patient?.name.charAt(0)}
                        </div>
                        <span className="font-bold text-sm">{patient?.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-medium text-muted-foreground">
                      {mounted ? new Date(rx.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '...'}
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {rx.medicines.map((m, i) => (
                          <Badge key={i} variant="outline" className="text-[10px] bg-white text-muted-foreground font-bold truncate">
                            {m}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="gap-2 text-primary border-primary/20 hover:bg-primary hover:text-white transition-all font-bold h-9 shadow-sm"
                              onClick={() => handleExplain(rx.id)}
                            >
                              <Sparkles className="w-4 h-4" />
                              AI Guide
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto border-none shadow-2xl p-0">
                            <div className="p-6 border-b bg-primary/5">
                              <DialogHeader>
                                <DialogTitle className="flex items-center gap-2 text-2xl font-black text-primary">
                                  <Sparkles className="w-6 h-6" />
                                  Patient Advisory: {patient?.name}
                                </DialogTitle>
                                <DialogDescription className="text-muted-foreground font-medium">
                                  Personalized AI-generated medical guidance for this treatment plan.
                                </DialogDescription>
                              </DialogHeader>
                            </div>
                            
                            <div className="p-6">
                              {!explanation ? (
                                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                                  <div className="relative">
                                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                                    <Sparkles className="w-4 h-4 absolute top-0 right-0 text-amber-500 animate-pulse" />
                                  </div>
                                  <p className="font-bold text-primary text-center">Synthesizing clinical data into patient-friendly advice...</p>
                                </div>
                              ) : (
                                <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                                  <section className="bg-primary/5 p-6 rounded-2xl border border-primary/10 shadow-sm">
                                    <h4 className="font-black text-primary mb-3 flex items-center gap-2 uppercase tracking-wider text-xs">
                                      <Info className="w-4 h-4" />
                                      Simple Explanation
                                    </h4>
                                    <p className="text-sm leading-relaxed text-foreground/90">{explanation.simpleExplanation}</p>
                                  </section>

                                  {explanation.urduExplanation && (
                                    <section className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 shadow-sm relative overflow-hidden">
                                      <div className="absolute top-0 right-0 p-2 opacity-5">
                                        <Sparkles className="w-12 h-12 text-emerald-700" />
                                      </div>
                                      <h4 className="font-black text-emerald-700 mb-3 flex items-center gap-2 uppercase tracking-wider text-xs">
                                        Urdu Summary (خلاصہ)
                                      </h4>
                                      <p className="text-xl leading-loose text-right font-medium text-emerald-900" dir="rtl">{explanation.urduExplanation}</p>
                                    </section>
                                  )}

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                      <h4 className="text-xs font-black text-muted-foreground uppercase tracking-widest border-l-2 border-primary pl-3">Lifestyle Adjustments</h4>
                                      <ul className="space-y-2">
                                        {explanation.lifestyleRecommendations.map((item, i) => (
                                          <li key={i} className="text-sm flex gap-3 bg-muted/30 p-3 rounded-lg border border-muted/50">
                                            <span className="text-primary font-black">•</span> 
                                            <span className="font-medium">{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div className="space-y-4">
                                      <h4 className="text-xs font-black text-muted-foreground uppercase tracking-widest border-l-2 border-secondary pl-3">Preventive Care</h4>
                                      <ul className="space-y-2">
                                        {explanation.preventiveAdvice.map((item, i) => (
                                          <li key={i} className="text-sm flex gap-3 bg-muted/30 p-3 rounded-lg border border-muted/50">
                                            <span className="text-secondary font-black">•</span> 
                                            <span className="font-medium">{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                            
                            <div className="p-6 border-t bg-muted/20 flex justify-end gap-3">
                              <Button variant="outline" className="font-bold">Close Portal</Button>
                              <Button className="font-bold bg-primary shadow-md">Print Advisory</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/5 hover:text-primary transition-all">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/5 hover:text-primary transition-all">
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
