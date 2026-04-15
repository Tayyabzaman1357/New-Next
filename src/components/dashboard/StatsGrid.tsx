import { Users, Calendar, ClipboardCheck, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { name: 'Total Patients', value: '1,284', icon: Users, trend: '+12% this month', color: 'text-blue-600', bg: 'bg-blue-100' },
  { name: 'Daily Appointments', value: '42', icon: Calendar, trend: '+5 from yesterday', color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { name: 'Prescriptions Issued', value: '156', icon: ClipboardCheck, trend: '98% accuracy', color: 'text-amber-600', bg: 'bg-amber-100' },
  { name: 'Revenue (Sim)', value: '$12,450', icon: TrendingUp, trend: '+8% vs last month', color: 'text-indigo-600', bg: 'bg-indigo-100' },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.name} className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                {stat.trend.split(' ')[0]}
              </span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">{stat.name}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

import { cn } from "@/lib/utils";