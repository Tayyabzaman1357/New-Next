"use client"

import { useState, useEffect } from "react";
import { Calendar as CalendarIcon, Clock, User, CheckCircle2, MoreHorizontal, Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { APPOINTMENTS, PATIENTS } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function AppointmentsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <CalendarIcon className="w-8 h-8 text-primary" />
            Appointment Schedule
          </h1>
          <p className="text-muted-foreground">Manage your daily consultations and patient bookings.</p>
        </div>
        <Button className="gap-2 bg-primary shadow-lg hover:shadow-xl transition-all h-11 px-6 rounded-xl font-bold">
          <Plus className="w-5 h-5" />
          New Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white overflow-hidden group">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Today's Visits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">12</div>
            <p className="text-xs text-emerald-500 font-bold mt-1 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-emerald-500" />
              +2 from yesterday
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-500">4</div>
            <p className="text-xs text-amber-500 font-bold mt-1">Requires attention</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600">98%</div>
            <p className="text-xs text-primary font-bold mt-1">Target achieved</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardHeader className="border-b bg-muted/10 pb-6 pt-6 px-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search appointments by patient..." 
                className="pl-10 h-11 bg-white border-muted shadow-sm rounded-xl focus:ring-primary/20" 
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Button variant="outline" className="h-11 rounded-xl flex-1 md:flex-none border-muted font-bold">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" className="h-11 rounded-xl flex-1 md:flex-none border-muted font-bold">
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30 border-none">
                <TableHead className="font-bold pl-6 py-4 uppercase text-[10px] tracking-widest">Patient Details</TableHead>
                <TableHead className="font-bold py-4 uppercase text-[10px] tracking-widest">Schedule</TableHead>
                <TableHead className="font-bold py-4 uppercase text-[10px] tracking-widest">Physician</TableHead>
                <TableHead className="font-bold py-4 uppercase text-[10px] tracking-widest">Status</TableHead>
                <TableHead className="text-right pr-6 font-bold py-4 uppercase text-[10px] tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {APPOINTMENTS.map((apt) => {
                const patient = PATIENTS.find(p => p.id === apt.patientId);
                return (
                  <TableRow key={apt.id} className="group hover:bg-primary/5 transition-colors border-b last:border-0">
                    <TableCell className="py-5 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary font-bold flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                          {patient?.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-foreground">{patient?.name}</div>
                          <div className="text-[10px] text-muted-foreground font-mono font-medium">#{patient?.id}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-foreground">
                          {mounted ? new Date(apt.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '...'}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                          <Clock className="w-3 h-3 text-primary" />
                          {mounted ? new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '...'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                        Dr. Sarah Wilson
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={cn(
                          "font-black text-[9px] px-2 py-0.5 border shadow-none uppercase tracking-tighter",
                          apt.status === 'confirmed' ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          apt.status === 'pending' ? "bg-amber-50 text-amber-600 border-amber-200" :
                          "bg-muted text-muted-foreground border-muted-foreground/20"
                        )}
                      >
                        {apt.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors">
                          <CheckCircle2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-muted-foreground/10">
                          <MoreHorizontal className="w-4 h-4" />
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
