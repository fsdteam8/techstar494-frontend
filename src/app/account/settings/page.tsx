'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Eye, EyeOff } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import api from '@/lib/accountApi/axios'

export default function SettingsPage() {
  // Password visibility states
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  // Form state
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // ---- Change Password Mutation ----
  const changePasswordMutation = useMutation({
    mutationFn: async () => {
      if (newPassword !== confirmPassword) {
        throw new Error('New password and confirm password do not match')
      }

      const res = await api.post('/auth/change-password', {
        currentPassword,
        newPassword,
        confirmPassword,
      })

      return res.data
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Password changed successfully')
      // Reset form
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setShowCurrent(false)
      setShowNew(false)
      setShowConfirm(false)
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          'Failed to change password'
      )
    },
  })

  const handleSubmit = () => {
    changePasswordMutation.mutate()
  }

  return (
    <div>
      <Card className="bg-[#F0EDF9] mt-6">
        <CardContent className="py-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-[#6B46C1]">Change Password</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Current Password */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-[#6B46C1] mb-1">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  className="w-full border border-[#6B46C1] rounded p-2 pr-10 bg-transparent focus:outline-none focus:ring-2 focus:ring-[#6B46C1]"
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-[#6B46C1]"
                  onClick={() => setShowCurrent(!showCurrent)}
                >
                  {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-[#6B46C1] mb-1">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  className="w-full border border-[#6B46C1] rounded p-2 pr-10 bg-transparent focus:outline-none focus:ring-2 focus:ring-[#6B46C1]"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-[#6B46C1]"
                  onClick={() => setShowNew(!showNew)}
                >
                  {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm New Password */}
            <div>
              <label className="block text-sm font-medium text-[#6B46C1] mb-1">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  className="w-full border border-[#6B46C1] rounded p-2 pr-10 bg-transparent focus:outline-none focus:ring-2 focus:ring-[#6B46C1]"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-[#6B46C1]"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end mt-6">
            <Button
              className="bg-[#6B46C1] hover:bg-[#815dd4] text-white"
              onClick={handleSubmit}
              disabled={changePasswordMutation.status === 'pending'}
            >
              {changePasswordMutation.status === 'pending'
                ? 'Saving...'
                : 'Save'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
