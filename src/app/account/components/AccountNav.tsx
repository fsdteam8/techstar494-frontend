'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'

export default function AccountNav() {
  const pathname = usePathname()
  const [openLogout, setOpenLogout] = useState(false)

  const navItems = [
    { name: 'My Profile', href: '/account/my-profile' },
    { name: 'Settings', href: '/account/settings' },
    { name: 'Purchase History', href: '/account/purchase-history' },
  ]

  const handleLogout = () => {
    signOut({ callbackUrl: '/' })
  }

  return (
    <div className="container mx-auto flex justify-between gap-12 border-b py-3 text-sm items-center">
      {/* Navigation links */}
      <div className="flex gap-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${
              pathname === item.href
                ? 'text-purple-600 font-semibold border-b-2 border-purple-600 pb-1'
                : 'text-gray-700 hover:text-purple-600'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* Logout button */}
      <div>
        <Button
          onClick={() => setOpenLogout(true)}
          className="bg-purple-600 text-white hover:bg-purple-700"
        >
          Log out
        </Button>

        {/* Confirmation Modal */}
        <Dialog open={openLogout} onOpenChange={setOpenLogout}>
          <DialogContent className="w-full !max-w-sm">
            <DialogHeader>
              <DialogTitle className="text-xl font-medium text-center text-purple-600">
                Confirm Logout
              </DialogTitle>
              <DialogDescription className="text-center mt-2 font-semibold">
                Are you sure you want to log out?
              </DialogDescription>
            </DialogHeader>

            <DialogFooter className="flex justify-center mt-4">
              <div className="flex gap-4">
                <Button onClick={() => setOpenLogout(false)} variant="outline">
                  Cancel
                </Button>
                <Button
                  onClick={handleLogout}
                  className="bg-purple-600 text-white hover:bg-purple-700"
                >
                  Yes, Log out
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
