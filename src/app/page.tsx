"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Stethoscope, ShieldCheck, HeartPulse } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth
    setTimeout(() => {
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F0F4F7]">
      {/* Left Side: Hero */}
      <div className="flex-1 medical-gradient p-12 flex flex-col justify-center text-white hidden md:flex">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary font-black text-2xl shadow-xl">
              M
            </div>
            <span className="text-4xl font-black tracking-tight">MediFlow</span>
          </div>
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            The Future of Healthcare <br /> Management is Here.
          </h1>
          <p className="text-xl text-white/80 mb-12">
            Integrated patient records, AI-powered diagnostic tools, and seamless appointment workflows in one secure platform.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <ShieldCheck className="w-8 h-8 mb-3 text-white" />
              <h3 className="font-bold mb-1">Secure & Private</h3>
              <p className="text-sm text-white/70">Role-based access control and HIPAA compliant infrastructure.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <HeartPulse className="w-8 h-8 mb-3 text-white" />
              <h3 className="font-bold mb-1">Patient Centric</h3>
              <p className="text-sm text-white/70">Visual timelines and comprehensive medical histories.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md glass-card border-none">
          <CardHeader className="space-y-2 text-center">
            <div className="md:hidden flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
                M
              </div>
              <span className="text-xl font-bold text-primary">MediFlow</span>
            </div>
            <CardTitle className="text-3xl">Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access the clinic portal</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input id="email" type="email" placeholder="dr.wilson@mediflow.com" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90" disabled={loading}>
                {loading ? "Verifying..." : "Login to Portal"}
              </Button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-4">Demo Credentials:</p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="text-[10px] bg-muted px-2 py-1 rounded">doctor@mediflow.com</span>
                <span className="text-[10px] bg-muted px-2 py-1 rounded">admin@mediflow.com</span>
                <span className="text-[10px] bg-muted px-2 py-1 rounded">receptionist@mediflow.com</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}