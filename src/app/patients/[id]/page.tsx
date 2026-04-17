
"use client"

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { PATIENTS, APPOINTMENTS, PRESCRIPTIONS, DIAGNOSIS_LOGS } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  User, 
  Phone, 
  MapPin, 
  Dna, 
  Calendar, 
  Plus, 
  FileText,
  Printer
} from "lucide-react";
import { HistoryTimeline } from "@/components/patients/HistoryTimeline";

export default function PatientProfile() {
  const { id } = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const patient = PATIENTS.find(p => p.id === id);

  if (!patient) return <div className="p-12 text-center">Patient not found</div>;

  // Aggregate timeline items
  const timelineItems = [
    ...APPOINTMENTS.filter(a => a.patientId === id).map(a => ({
      id: a.id,
      type: 'appointment' as const,
      title: 'Doctor Appointment',
      description: `Follow-up consultation with Dr. Wilson.`,
      date: a.date,
      status: a.status
    })),
    ...PRESCRIPTIONS.filter(p => p.patientId === id).map(p => ({
      id: p.id,
      type: 'prescription' as const,
      title: 'Prescription Issued',
      description: `Medicines: ${p.medicines.join(', ')}`,
      date: p.createdAt,
    })),
    ...DIAGNOSIS_LOGS.filter(d => d.patientId === id).map(d => ({
      id: d.id,
      type: 'diagnosis' as const,
      title: 'Symptom Analysis',
      description: d.aiResponse,
      date: d.createdAt,
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            {patient.name}
            <Badge variant="outline" className="text-xs">{patient.id}</Badge>
          </h1>
          <p className="text-muted-foreground">
            Registered on {mounted ? new Date(patient.createdAt).toLocaleDateString() : '...'}
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" className="gap-2">
            <Printer className="w-4 h-4" />
            Print Summary
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Book Appointment
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Patient Info Card */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="h-24 medical-gradient" />
            <div className="px-6 -mt-12 text-center">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-white shadow-lg mx-auto flex items-center justify-center text-3xl font-bold text-primary">
                {patient.name.charAt(0)}
              </div>
              <h3 className="mt-4 text-xl font-bold">{patient.name}</h3>
              <p className="text-sm text-muted-foreground">{patient.age} years old • {patient.gender}</p>
            </div>
            <CardContent className="mt-6 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-muted rounded-lg"><Phone className="w-4 h-4" /></div>
                {patient.contact}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-muted rounded-lg"><MapPin className="w-4 h-4" /></div>
                New York, USA
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-muted rounded-lg"><Dna className="w-4 h-4" /></div>
                Blood Type: O+
              </div>
              <div className="pt-4 border-t border-border">
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Internal Notes</h4>
                <p className="text-xs text-muted-foreground leading-relaxed italic">
                  Patient has a history of mild asthma. Advised to stay hydrated and monitor breathing during seasonal changes.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* History Tabs */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="timeline" className="w-full">
            <TabsList className="bg-white border p-1 rounded-xl w-full justify-start h-auto gap-1">
              <TabsTrigger value="timeline" className="rounded-lg py-2.5 flex-1 md:flex-none gap-2">
                <Calendar className="w-4 h-4" />
                Medical Timeline
              </TabsTrigger>
              <TabsTrigger value="prescriptions" className="rounded-lg py-2.5 flex-1 md:flex-none gap-2">
                <FileText className="w-4 h-4" />
                Prescriptions
              </TabsTrigger>
              <TabsTrigger value="vitals" className="rounded-lg py-2.5 flex-1 md:flex-none gap-2">
                <User className="w-4 h-4" />
                Vital Stats
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="timeline" className="mt-6">
              <HistoryTimeline items={timelineItems} />
            </TabsContent>

            <TabsContent value="prescriptions" className="mt-6 space-y-4">
              {PRESCRIPTIONS.filter(p => p.patientId === id).map(p => (
                <Card key={p.id} className="border-none shadow-sm hover:ring-1 hover:ring-primary/20 transition-all">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-lg">Prescription #{p.id}</CardTitle>
                    <Badge variant="secondary">
                      {mounted ? new Date(p.createdAt).toLocaleDateString() : '...'}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Medicines</p>
                        <div className="flex flex-wrap gap-2">
                          {p.medicines.map((m, i) => (
                            <Badge key={i} variant="outline" className="bg-primary/5">{m}</Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Doctor</p>
                        <p className="text-sm font-medium">Dr. Wilson</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Instructions</p>
                      <p className="text-sm">{p.instructions}</p>
                    </div>
                    <div className="mt-4 pt-4 border-t flex justify-end">
                      <Button size="sm" variant="ghost" className="text-primary gap-2">
                        <FileText className="w-4 h-4" />
                        Download PDF
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
