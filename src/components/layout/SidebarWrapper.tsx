"use client"

import { usePathname } from "next/navigation";
import { Sidebar } from "./Navbar";

export function SidebarWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#F0F4F7]">
      <Sidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8 transition-all">
        <div className="max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
