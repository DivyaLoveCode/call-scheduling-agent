import { SidebarTrigger } from "@components/ui/sidebar";
import Logo from "/public/images/logo/thynkwise.png"; 
import Link from "next/link";
import Image from "next/image";

import { UserNav } from "./UserNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60 dark:shadow-gray-700">
      <div className="mx-4 flex h-24 items-center">
        <div className="flex items-center space-x-4">
          
          <SidebarTrigger />
          <Link href="/dashboard">
            <Image
              src={Logo}
              alt="Thynkwise Logo"
              className="h-16 w-auto"
              priority
            />
          </Link>
          {/* <h1 className="font-bold">Dashboard</h1> */}
        </div>
        <div className="flex items-center justify-end ml-auto space-x-4">
          
          <UserNav />
        </div>
      </div>
    </header>
  );
}
