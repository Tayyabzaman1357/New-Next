
"use client"

import { useState, useEffect } from "react";
import { Calendar, ClipboardList, Stethoscope, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  type: 'appointment' | 'prescription' | 'diagnosis' | 'risk';
  title: string;
  description: string;
  date: string;
  status?: string;
}

export function HistoryTimeline({ items }: { items: TimelineItem[] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-border">
      {items.map((item, idx) => {
        let Icon = Calendar;
        let iconColor = "text-blue-500 bg-blue-100";
        
        switch(item.type) {
          case 'prescription': Icon = ClipboardList; iconColor = "text-emerald-500 bg-emerald-100"; break;
          case 'diagnosis': Icon = Stethoscope; iconColor = "text-purple-500 bg-purple-100"; break;
          case 'risk': Icon = AlertTriangle; iconColor = "text-red-500 bg-red-100"; break;
        }

        return (
          <div key={item.id} className="relative">
            <div className={cn("absolute -left-[31px] top-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm", iconColor)}>
              <Icon className="w-3 h-3" />
            </div>
            
            <div className="glass-card p-4 rounded-xl border border-border/50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-sm">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {mounted ? (
                      <>
                        {new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </>
                    ) : (
                      "Loading date..."
                    )}
                  </p>
                </div>
                {item.status && (
                  <Badge variant="outline" className="text-[10px] capitalize">{item.status}</Badge>
                )}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
