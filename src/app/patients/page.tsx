"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Search, Filter, MoreVertical, Eye, UserPlus } from "lucide-react";
import { PATIENTS } from "@/lib/db";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function PatientsList() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredPatients = PATIENTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Patient Records</h1>
          <p className="text-muted-foreground">Comprehensive database of all registered clinic patients.</p>
        </div>
        <Button className="gap-2 bg-primary shadow-lg hover:shadow-xl transition-all h-11 px-6">
          <UserPlus className="w-5 h-5" />
          Add New Patient
        </Button>
      </div>

      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardHeader className="border-b bg-muted/10 pb-6 pt-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name, ID or contact..." 
                className="pl-10 h-11 bg-white border-muted shadow-sm focus:ring-primary/20" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <Button variant="outline" size="icon" className="h-11 w-11 shrink-0">
                <Filter className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="h-11 px-5 border-muted text-sm font-semibold">
                Filters: Last 30 Days
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30 border-none">
                <TableHead className="w-[100px] font-bold py-4 pl-6">ID</TableHead>
                <TableHead className="font-bold">Patient Name</TableHead>
                <TableHead className="font-bold">Profile Details</TableHead>
                <TableHead className="font-bold">Contact Info</TableHead>
                <TableHead className="font-bold">Last Encounter</TableHead>
                <TableHead className="text-right font-bold pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow 
                  key={patient.id} 
                  className="cursor-pointer group hover:bg-primary/5 transition-colors border-b border-muted/50 last:border-0" 
                  onClick={() => router.push(`/patients/${patient.id}`)}
                >
                  <TableCell className="font-mono text-[10px] text-muted-foreground pl-6">
                    <span className="bg-muted/50 px-2 py-0.5 rounded">#{patient.id}</span>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary font-bold flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        {patient.name.charAt(0)}
                      </div>
                      <div className="font-bold text-sm">{patient.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <span className="text-sm font-medium">{patient.age} yrs</span>
                      <Badge variant="outline" className={cn(
                        "text-[9px] uppercase font-black px-1.5 py-0 border-primary/20 bg-primary/5 text-primary",
                        patient.gender === 'female' ? "bg-pink-50 text-pink-600 border-pink-200" : "bg-blue-50 text-blue-600 border-blue-200"
                      )}>
                        {patient.gender}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-muted-foreground">{patient.contact}</TableCell>
                  <TableCell className="text-sm">
                    {mounted ? (
                      <span className="text-muted-foreground font-medium">
                        {new Date(patient.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    ) : '...'}
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/10 hover:text-primary">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-muted/80">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredPatients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-48 text-center text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="w-8 h-8 opacity-20" />
                      <p>No patients found matching your search.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
