"use client"

import { useState, useEffect } from "react";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Calendar, ArrowRight, Zap, Activity } from "lucide-react";
import { APPOINTMENTS, PATIENTS } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, Dr. Wilson</h1>
          <p className="text-muted-foreground">You have 8 patients scheduled for today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 shadow-sm">
            <Calendar className="w-4 h-4" />
            Schedule View
          </Button>
          <Button className="gap-2 bg-primary shadow-md hover:shadow-lg transition-all">
            <PlusCircle className="w-4 h-4" />
            New Appointment
          </Button>
        </div>
      </div>

      <StatsGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Appointments */}
        <Card className="lg:col-span-2 border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div>
              <CardTitle className="text-xl font-bold">Upcoming Appointments</CardTitle>
              <CardDescription>Scheduled patients for the next 24 hours</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/10 font-bold">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30 border-none">
                  <TableHead className="font-bold">Patient</TableHead>
                  <TableHead className="font-bold">Time</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="text-right font-bold">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {APPOINTMENTS.map((apt) => {
                  const patient = PATIENTS.find(p => p.id === apt.patientId);
                  return (
                    <TableRow key={apt.id} className="group border-b border-muted/50 last:border-0">
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs group-hover:bg-primary group-hover:text-white transition-colors">
                            {patient?.name.charAt(0)}
                          </div>
                          <span className="font-semibold text-sm">{patient?.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {mounted ? new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={apt.status === 'confirmed' ? 'default' : 'secondary'} 
                          className={cn(
                            "capitalize font-bold px-2 py-0.5 text-[10px]",
                            apt.status === 'confirmed' ? "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200" : "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200"
                          )}
                        >
                          {apt.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full hover:bg-primary/5 hover:text-primary">
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Side Panels */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg medical-gradient text-white overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap className="w-24 h-24" />
            </div>
            <CardHeader className="relative z-10">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-2">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-white font-bold">AI Health Risk Monitor</CardTitle>
              <CardDescription className="text-white/80">Real-time pattern analysis</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 space-y-4">
              <div className="p-4 bg-white/15 backdrop-blur-lg rounded-xl border border-white/20 shadow-inner">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/90">Critical Insight</span>
                  <Badge className="bg-white text-primary hover:bg-white text-[10px] font-bold px-2 py-0">High Priority</Badge>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  Seasonal allergy symptoms observed in 4 patients from the North Wing today. Consider prophylactic advisory.
                </p>
              </div>
              <Button className="w-full bg-white text-primary hover:bg-white/90 font-bold shadow-md">
                Full AI Report
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold">Workflow Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3 h-12 border-muted/50 hover:border-primary hover:bg-primary/5 group">
                <PlusCircle className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                Register New Patient
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 h-12 border-muted/50 hover:border-primary hover:bg-primary/5 group">
                <Activity className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                Clinical Analysis Tool
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
