

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import AppSidebar from "./dashboard/AppSidebar";
import NavbarClient from "./dashboard/NavbarClient";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <SidebarProvider>
    
          <AppSidebar />
          <SidebarInset className="flex-1">
        <NavbarClient />
        
            <main className="p-4 ">


              {children}

            </main>

          </SidebarInset>
      </SidebarProvider>

    
  );
}