'use client'

import { Fragment, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Settings, Calendar } from 'lucide-react'   // icons!

/* ─────────────────────────── Trigger ─────────────────────────── */
export function SidebarTrigger({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
      aria-label="Open sidebar"
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  )
}

/* ─────────────────────────── Drawer ──────────────────────────── */
export default function Sidebar() {
  const [open, setOpen]   = useState(false)
  const pathname          = usePathname()

  const linkClasses = (href) =>
    `flex items-center gap-2 px-3 py-2 rounded-md
     ${pathname === href
       ? 'bg-gray-200 dark:bg-gray-700 font-semibold'
       : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`

  return (
    <>
      {/* Trigger in a portal inside Header */}
      <SidebarTrigger onClick={() => setOpen(true)} />

      {/* Drawer */}
      <Transition show={open} as={Fragment}>
        <Dialog onClose={setOpen} className="relative z-40">
          {/* Panel */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300" enterFrom="-translate-x-full" enterTo="translate-x-0"
            leave="ease-in duration-200"  leaveFrom="translate-x-0"      leaveTo="-translate-x-full"
          >
            <div className="fixed inset-y-0 left-0 w-64
                            bg-background/95 backdrop-blur shadow-lg
                            supports-[backdrop-filter]:bg-background/60 p-4">
              <h2 className="mb-4 text-lg font-semibold">Menu</h2>

              <nav className="space-y-1">
                <Link href="/dashboard"          className={linkClasses('/dashboard')}>
                  <Home      size={18} /> Dashboard
                </Link>
                <Link href="/dashboard/settings" className={linkClasses('/dashboard/settings')}>
                  <Settings  size={18} /> Settings
                </Link>
                <Link href="/dashboard/schedule" className={linkClasses('/dashboard/schedule')}>
                  <Calendar  size={18} /> Schedule
                </Link>
              </nav>
            </div>
          </Transition.Child>

          {/* Backdrop */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100"
            leave="ease-in duration-200"  leaveFrom="opacity-100" leaveTo="opacity-0"
          >
            <Dialog.Backdrop className="fixed inset-0 bg-black/30" />
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  )
}
