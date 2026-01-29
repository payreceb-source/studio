import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { headers } from 'next/headers';
import { UserRole } from "@/lib/types";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = headers().get('next-url') || '';
  
  // In a real app, you would get the user's role from a session.
  // Here, we infer it from the URL for demonstration purposes.
  const role: UserRole = pathname.includes('/dashboard/atacadista') ? 'atacadista' : 'revendedor';

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <DashboardSidebar role={role} />
        <SidebarInset className="flex-1">
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
