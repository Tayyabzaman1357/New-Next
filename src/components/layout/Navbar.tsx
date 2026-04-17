"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  ClipboardList, 
  Stethoscope, 
  LogOut,
  Activity,
  Menu,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Patient Records', href: '/patients', icon: Users },
  { name: 'Appointments', href: '/appointments', icon: Calendar },
  { name: 'Prescription Hub', href: '/prescriptions', icon: ClipboardList },
  { name: 'AI Symptom Check', href: '/ai-check', icon: Stethoscope },
  { name: 'Performance', href: '/analytics', icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={cn(
      "h-screen bg-white border-r flex flex-col fixed left-0 top-0 z-50 transition-all duration-300 hidden md:flex shadow-2xl shadow-black/5",
      isCollapsed ? "w-20" : "w-64"
    )}>
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20 shrink-0">
              M
            </div>
            {!isCollapsed && (
              <span className="text-2xl font-black text-primary tracking-tighter animate-in slide-in-from-left-2">MediFlow</span>
            )}
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all relative group",
                  isActive 
                    ? "bg-primary text-white shadow-md shadow-primary/20" 
                    : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
                {!isCollapsed && (
                  <span className="animate-in fade-in slide-in-from-left-2">{item.name}</span>
                )}
                {isActive && !isCollapsed && (
                  <ChevronRight className="w-4 h-4 ml-auto text-white/70" />
                )}
                {isCollapsed && (
                  <div className="absolute left-16 bg-primary text-white px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-4 pt-6 border-t border-muted/50">
          {!isCollapsed && (
            <div className="medical-gradient p-4 rounded-2xl shadow-lg border border-white/20 animate-in zoom-in-95">
              <p className="text-[10px] font-black text-white/70 mb-1 uppercase tracking-widest">Clinic Status</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white">PRO PORTAL</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>
          )}
          
          <Button 
            variant="ghost" 
            className={cn(
              "w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 font-bold rounded-xl h-11",
              isCollapsed ? "px-0 justify-center" : "px-4"
            )}
            onClick={() => window.location.href = '/'}
          >
            <LogOut className={cn("w-5 h-5", !isCollapsed && "mr-3")} />
            {!isCollapsed && "Sign Out"}
          </Button>
        </div>
      </div>
    </div>
  );
}
