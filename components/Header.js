import { SidebarTrigger } from "@components/ui/sidebar";
import { UserNav } from "./Header/UserNav";



export default function Header() {
  return (
    <header className="sticky top-0 z-10 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60 dark:shadow-gray-700">
      <div className="mx-4 flex h-14 items-center">
        <div className="flex items-center space-x-4">
          <SidebarTrigger />
          {/* <h1 className="font-bold">Dashboard</h1> */}
        </div>
        <div className="flex items-center justify-end ml-auto space-x-4">
          
          <UserNav />
        </div>
      </div>
    </header>
  );
}
