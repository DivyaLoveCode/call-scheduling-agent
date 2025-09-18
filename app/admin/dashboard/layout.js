// app/(main)/admin/dashboard/layout.js
import Header from '@components/Header/Header';
import SideNav from '@components/SideNav/AdminSideNav';
import { SidebarInset, SidebarProvider } from '@components/ui/sidebar';
import { Providers } from '../../(main)/dashboard/providers';// adjust if needed

export default function AdminDashboardLayout({ children }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-hidden">
        {/* Sidebar */}
        <SideNav />

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          <SidebarInset>
            <Header />
            <Providers>
              <main className="flex-1 overflow-y-auto p-4">
                <div className="w-full overflow-auto">
                  {children}
                </div>
              </main>
            </Providers>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
