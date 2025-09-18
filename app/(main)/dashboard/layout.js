import Header from '@components/Header/Header';
import SideNav from '@components/SideNav/SideNav';
import { SidebarInset, SidebarProvider } from '@components/ui/sidebar';
import { Providers } from './providers'; // ✅ Import relative to layout.js

export default function DashboardLayoutWrapper({ children }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-hidden">
        {/* Sidebar */}
        <SideNav />

        {/* Main Content Area */}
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


// export default function DashboardLayoutWrapper({ children }) {
//   return (
//     <SidebarProvider>
//       <div className="flex min-h-screen w-full">
//         {/* Sidebar */}
//         <SideNav />

//         {/* Main Content */}
//         <div className="flex-1 flex flex-col overflow-hidden">
//           <SidebarInset>
//             <Header />
//             <Providers>
//               <main className="flex-1 overflow-x-auto p-4">
//                 <div className="w-full overflow-x-auto">
//                   {children}
//                 </div>
//               </main>
//             </Providers>
//           </SidebarInset>
//         </div>
//       </div>
//     </SidebarProvider>
//   );
// }

/*export default function DashboardLayoutWrapper({ children }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        
        <SideNav />

        
        <div className="flex-1 flex flex-col">
          <SidebarInset>
            <Header />
            <Providers>
              <main className="flex-1 overflow-x-hidden p-4">
                {children}
              </main>
            </Providers>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}*/






