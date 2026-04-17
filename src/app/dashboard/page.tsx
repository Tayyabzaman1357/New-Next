
"use client"

import { useState, useEffect } from "react";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Calendar, ArrowRight, Activity, Zap } from "lucide-react";
import { APPOINTMENTS, PATIENTS } from "@/lib/db";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome, Dr. Wilson</h1>
          <p className="text-muted-foreground">You have 8 patients scheduled for today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            Schedule View
          </Button>
          <Button className="gap-2 bg-primary">
            <PlusCircle className="w-4 h-4" />
            New Appointment
          </Button>
        </div>
      </div>

      <StatsGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Appointments */}
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>Scheduled patients for the next 24 hours</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead>Patient</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {APPOINTMENTS.map((apt) => {
                  const patient = PATIENTS.find(p => p.id === apt.patientId);
                  return (
                    <TableRow key={apt.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                            {patient?.name.charAt(0)}
                          </div>
                          {patient?.name}
                        </div>
                      </TableCell>
                      <TableCell>
                        {mounted ? new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                      </TableCell>
                      <TableCell>
                        <Badge variant={apt.status === 'confirmed' ? 'default' : 'secondary'} className="capitalize">
                          {apt.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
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

        {/* AI Insight Card */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardHeader>
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mb-2">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle>AI Risk Detection</CardTitle>
              <CardDescription className="text-white/70">Automatic pattern recognition</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold uppercase">Trending Pattern</span>
                    <Badge variant="destructive" className="bg-red-500 hover:bg-red-600 text-[10px]">High Priority</Badge>
                  </div>
                  <p className="text-sm font-medium">Flu-like symptoms increasing in North Wing (4 cases today).</p>
                </div>
                <Button className="w-full bg-white text-primary hover:bg-white/90">
                  View Full Report
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <PlusCircle className="w-4 h-4 text-primary" />
                Add New Patient
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <Activity className="w-4 h-4 text-primary" />
                Symptom Analysis
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
