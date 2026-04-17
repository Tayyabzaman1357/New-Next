export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Global layout is now handled in src/app/layout.tsx via SidebarWrapper
  return <>{children}</>;
}
