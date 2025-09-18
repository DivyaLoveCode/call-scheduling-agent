'use client';

import Link from 'next/link';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import Logo from '/public/images/logo/thynkwise.png';

// Icon imports
import { LogIn, UserPlus, LogOut } from 'lucide-react';

export default function Header() {
  const { data: session, status } = useSession();
  const loading = status === 'loading';

  return (
    <header className="">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4">
        {/* ──────── Logo ──────── */}
        <Link href={session ? '/dashboard' : '/'} className="flex items-center">
          <Image src={Logo} alt="Company Logo" priority className="h-16 w-auto" />
        </Link>

        {/* ──────── Auth Buttons ──────── */}
        {!loading && (
          <nav className="flex items-center gap-6 text-green-900 text-lg">
            {!session ? (
              <>
                <Link href="/register" className="flex items-center gap-1 hover:text-white">
                  <UserPlus size={20} />
                  <span>Register</span>
                </Link>
                <Link href="/login" className="flex items-center gap-1 hover:text-white">
                  <LogIn size={20} />
                  <span>Login</span>
                </Link>
              </>
            ) : (
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="flex items-center gap-1 hover:text-red-600"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
