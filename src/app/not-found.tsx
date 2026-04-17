"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileQuestion, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4 animate-in fade-in duration-500">
      <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-8 shadow-inner relative group">
        <div className="absolute inset-0 bg-primary/5 rounded-3xl animate-ping opacity-20" />
        <FileQuestion className="w-12 h-12 relative z-10 group-hover:scale-110 transition-transform" />
      </div>
      
      <h1 className="text-4xl font-black text-primary mb-2 tracking-tighter">404 - Record Not Found</h1>
      <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
        The clinical record, patient file, or page you're searching for seems to be missing from our database. It might have been relocated or archived.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button asChild variant="outline" className="gap-2 h-12 px-6 border-muted-foreground/20 hover:bg-muted/50 rounded-xl font-bold">
          <Link href="/dashboard">
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Link>
        </Button>
        <Button asChild className="gap-2 bg-primary h-12 px-8 rounded-xl font-bold shadow-lg shadow-primary/20">
          <Link href="/dashboard">
            <Home className="w-4 h-4" />
            Portal Dashboard
          </Link>
        </Button>
      </div>
      
      <div className="mt-16 pt-8 border-t border-dashed border-muted-foreground/20 max-w-sm">
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground font-medium uppercase tracking-widest opacity-60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          MediFlow System Status: Operational
        </div>
      </div>
    </div>
  );
}
