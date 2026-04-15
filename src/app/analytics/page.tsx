"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell,
  PieChart,
  Pie
} from "recharts";
import { Activity, TrendingUp, Users, Calendar } from "lucide-react";

const visitData = [
  { name: 'Mon', visits: 45 },
  { name: 'Tue', visits: 52 },
  { name: 'Wed', visits: 38 },
  { name: 'Thu', visits: 65 },
  { name: 'Fri', visits: 48 },
  { name: 'Sat', visits: 24 },
  { name: 'Sun', visits: 12 },
];

const diseaseData = [
  { name: 'Common Cold', value: 35, color: '#2261BF' },
  { name: 'Hypertension', value: 25, color: '#4CBAD2' },
  { name: 'Diabetes', value: 20, color: '#8b5cf6' },
  { name: 'Skin Rash', value: 15, color: '#f43f5e' },
  { name: 'Other', value: 5, color: '#94a3b8' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Health Analytics</h1>
        <p className="text-muted-foreground">Detailed insights into clinic performance and patient health trends.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Clinic Performance Index</p>
            <div className="flex items-end gap-2">
              <h3 className="text-3xl font-bold">94.2%</h3>
              <span className="text-emerald-500 text-sm font-bold flex items-center mb-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +2.4%
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Avg. Consultation Time</p>
            <div className="flex items-end gap-2">
              <h3 className="text-3xl font-bold">18m</h3>
              <span className="text-muted-foreground text-sm mb-1">Optimum range</span>
            </div>
          </CardContent>
        </Card>
        {/* Reusing existing card styles */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Weekly Patient Traffic</CardTitle>
            <CardDescription>Number of visits recorded across the clinic</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="visits" fill="#2261BF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Disease Distribution</CardTitle>
            <CardDescription>Common diagnosis breakdown this month</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={diseaseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {diseaseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-1/3 space-y-2">
              {diseaseData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                  <span className="text-xs text-muted-foreground truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle>Predictive Patient Load</CardTitle>
          <CardDescription>Forecasted number of visits based on historical patterns</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={visitData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
              />
              <Line type="monotone" dataKey="visits" stroke="#4CBAD2" strokeWidth={3} dot={{fill: '#4CBAD2', strokeWidth: 2, r: 4}} activeDot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}