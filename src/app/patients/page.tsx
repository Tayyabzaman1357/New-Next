
"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Search, Filter, MoreVertical, Eye } from "lucide-react";
import { PATIENTS } from "@/lib/db";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

export default function PatientsList() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Patient Records</h1>
          <p className="text-muted-foreground">Manage and view all registered patients.</p>
        </div>
        <Button className="gap-2 bg-primary">
          <PlusCircle className="w-4 h-4" />
          Add New Patient
        </Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="border-b bg-muted/20 pb-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search by name, ID or contact..." className="pl-10 h-10" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="h-10 w-10">
                <Filter className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="h-10">Last 30 Days</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Age / Gender</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PATIENTS.map((patient) => (
                <TableRow key={patient.id} className="cursor-pointer hover:bg-muted/20" onClick={() => router.push(`/patients/${patient.id}`)}>
                  <TableCell className="font-mono text-xs text-muted-foreground">#{patient.id}</TableCell>
                  <TableCell>
                    <div className="font-semibold">{patient.name}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <span>{patient.age}y</span>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold px-1 py-0">{patient.gender}</Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{patient.contact}</TableCell>
                  <TableCell className="text-sm">
                    {mounted ? new Date(patient.createdAt).toLocaleDateString() : '...'}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="w-4 h-4 text-primary" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
