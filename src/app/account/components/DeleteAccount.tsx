'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
// import { AlertTriangle } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DeleteAccountCard({
  deleteMutation,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deleteMutation: any
}) {
  const [open, setOpen] = useState(false)

  const handleDelete = () => {
    deleteMutation.mutate(undefined, {
      onSuccess: () => {
        setOpen(false)
      },
    })
  }

  return (
    <Card className="bg-[#FFF5F5] border border-red-300">
      <CardContent className="py-6 flex justify-start">
        {/* Trigger Button */}
        <Button variant="destructive" onClick={() => setOpen(true)}>
          Delete Account
        </Button>

        {/* Confirmation Modal */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="w-full !max-w-sm">
            <DialogHeader>
              <DialogTitle className="text-2xl font-medium text-purple-600 text-center">
                <span className="underline text-black">Grand </span> Purp
              </DialogTitle>
              <DialogDescription className="text-center font-semibold mt-2">
                Are you sure you want to delete your account? This action cannot
                be undone.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter className="flex justify-center mx-auto mt-4">
              <div className="flex gap-4">
                <Button
                  className="bg-[#6B46C1] text-white"
                  onClick={() => setOpen(false)}
                >
                  No
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={deleteMutation.isLoading}
                >
                  {deleteMutation.isLoading ? 'Deleting...' : 'Yes, Delete'}
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
