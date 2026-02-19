'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import {
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
} from '@/lib/accountApi/user.service'
import { Loader2 } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { toast } from 'sonner'
import { signOut } from 'next-auth/react'
import DeleteAccountCard from '../../components/DeleteAccount'

export default function MyProfileClient() {
  const queryClient = useQueryClient()
  const [isEditingPersonal, setIsEditingPersonal] = useState(false)
  const [isEditingAddress, setIsEditingAddress] = useState(false)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [selectedImage, setSelectedImage] = useState<File | null>(null)

  // ---- Query ----
  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['userProfile'],
    queryFn: getUserProfile, // already returns user object
  })

  // ---- Update Mutation ----
  const updateMutation = useMutation({
    mutationFn: (formDataToSend: FormData) => updateUserProfile(formDataToSend),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['userProfile'] })
      toast.success(res?.message || 'Profile updated successfully!')
      setIsEditingPersonal(false)
      setIsEditingAddress(false)
      setSelectedImage(null)
      setFormData({})
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || err?.message || 'Update failed'
      )
    },
  })

  // ---- Delete Mutation ----
  const deleteMutation = useMutation({
    mutationFn: deleteUserProfile,
    onSuccess: (res) => {
      toast.success(res?.message || 'Account deleted successfully!')
      queryClient.removeQueries({ queryKey: ['userProfile'] })
      signOut({ callbackUrl: '/login' })
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || err?.message || 'Delete failed'
      )
    },
  })

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-40">
        <Loader2 className="animate-spin w-6 h-6 text-purple-600" />
        <p className="text-[purple]">Please wait...</p>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="text-red-500 text-center">
        <p>Failed to load profile.</p>
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-explicit-any */}
        {error && <p className="text-sm mt-2">{(error as any).message}</p>}
      </div>
    )
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const createFormData = (includeImage = false) => {
    const formDataToSend = new FormData()
    const fields = [
      'firstName',
      'lastName',
      'phone',
      'country',
      'state',
      'city',
      'address',
      'texId',
      'bio',
    ]

    fields.forEach((field) => {
      formDataToSend.append(field, formData[field] || user[field] || '')
    })

    if (includeImage && selectedImage) {
      formDataToSend.append('image', selectedImage)
    }

    return formDataToSend
  }

  const handleUpdate = (includeImage = false) => {
    const formDataToSend = createFormData(includeImage)
    updateMutation.mutate(formDataToSend)
  }

  return (
    <div className="space-y-6">
      {/* ---- Profile Header ---- */}
      <Card className="bg-[#F0EDF9]">
        <CardContent className="flex justify-between items-center py-6">
          <div className="flex items-center gap-4">
            <Image
              src={user.imageLink || '/default-user.png'}
              alt={user.firstName || 'User'}
              width={80}
              height={80}
              className="w-20 h-20 rounded-full object-cover border-2 border-purple-300"
            />
            <div>
              <h2 className="text-xl font-semibold text-[#6B46C1]">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-gray-500">@{user.userName}</p>
              <p className="text-gray-500">{user.address || 'No address'}</p>
            </div>
          </div>

          <div className="text-center bg-[#D1C6EC] px-6 py-4 rounded-lg">
            <p className="text-gray-600">Reward Points</p>
            <p className="text-2xl font-bold text-purple-600">
              {user.points ?? 0}
            </p>
            <button className="text-sm mt-2 bg-[#6B46C1] text-white px-3 py-1 rounded">
              Use points
            </button>
          </div>
        </CardContent>
      </Card>

      {/* ---- Upload Image ---- */}
      <Card className="bg-[#F0EDF9]">
        <CardContent className="py-4">
          <h3 className="font-semibold text-[#6B46C1] mb-2">Profile Image</h3>
          <div className="flex items-center gap-4">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedImage(e.target.files?.[0] || null)}
              className="mb-2 flex-1"
            />
            <Button
              onClick={() => handleUpdate(true)}
              disabled={!selectedImage || updateMutation.isPending}
              className="bg-[#6B46C1] text-white hover:bg-[#815dd4]"
            >
              {updateMutation.isPending ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
          {selectedImage && (
            <p className="text-sm text-gray-500 mt-2">
              Selected: {selectedImage.name}
            </p>
          )}
        </CardContent>
      </Card>

      {/* ---- Personal Info ---- */}
      <Card className="bg-[#F0EDF9]">
        <CardContent className="py-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-[#6B46C1]">
              Personal Information
            </h3>
            <Button
              className="border-[#6B46C1] text-white hover:bg-[#815dd4]"
              onClick={() => {
                if (isEditingPersonal) handleUpdate(false)
                else setIsEditingPersonal(true)
              }}
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending
                ? 'Saving...'
                : isEditingPersonal
                  ? 'Save'
                  : 'Edit'}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'firstName', label: 'First Name', value: user.firstName },
              { id: 'lastName', label: 'Last Name', value: user.lastName },
              { id: 'phone', label: 'Phone Number', value: user.phone },
            ].map((field) => (
              <div key={field.id} className="flex flex-col">
                <label
                  htmlFor={field.id}
                  className="text-[#6B46C1] font-medium mb-1"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  name={field.id}
                  disabled={!isEditingPersonal}
                  onChange={handleChange}
                  value={
                    formData[field.id] !== undefined
                      ? formData[field.id]
                      : field.value || ''
                  }
                  className="w-full border border-[#6B46C1] rounded p-2 bg-transparent 
                             disabled:bg-transparent text-[#6B46C1] focus:outline-none 
                             focus:ring-1 focus:ring-[#6B46C1] focus:border-[#6B46C1]"
                />
              </div>
            ))}

            {/* Email - Read Only */}
            <div className="flex flex-col">
              <label className="text-[#6B46C1] font-medium mb-1">Email</label>
              <input
                disabled
                value={user.email || ''}
                className="w-full border border-[#6B46C1] rounded p-2 bg-gray-100 
                           text-[#6B46C1] cursor-not-allowed"
              />
            </div>

            {/* Bio */}
            <div className="flex flex-col col-span-2">
              <label htmlFor="bio" className="text-[#6B46C1] font-medium mb-1">
                Bio
              </label>
              <textarea
                id="bio"
                name="bio"
                disabled={!isEditingPersonal}
                onChange={handleChange}
                value={
                  formData.bio !== undefined ? formData.bio : user.bio || ''
                }
                className="w-full border border-[#6B46C1] rounded p-2 
                           bg-transparent disabled:bg-transparent 
                           text-[#6B46C1] focus:outline-none focus:ring-1 focus:ring-[#6B46C1] focus:border-[#6B46C1]"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ---- Address Info ---- */}
      <Card className="bg-[#F0EDF9] mt-6">
        <CardContent className="py-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-[#6B46C1]">
              Address Information
            </h3>
            <Button
              className="border-[#6B46C1] text-white hover:bg-[#815dd4]"
              onClick={() => {
                if (isEditingAddress) handleUpdate(false)
                else setIsEditingAddress(true)
              }}
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending
                ? 'Saving...'
                : isEditingAddress
                  ? 'Save'
                  : 'Edit'}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'country', label: 'Country', value: user.country },
              { id: 'city', label: 'City', value: user.city },
              { id: 'state', label: 'State', value: user.state },
              {
                id: 'address',
                label: 'Address',
                value: user.address,
                colSpan: 2,
              },
              { id: 'texId', label: 'Tex ID', value: user.texId },
            ].map((field) => (
              <div
                key={field.id}
                className={`flex flex-col ${field.colSpan ? 'col-span-2' : ''}`}
              >
                <label
                  htmlFor={field.id}
                  className="text-[#6B46C1] font-medium mb-1"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  name={field.id}
                  disabled={!isEditingAddress}
                  onChange={handleChange}
                  value={
                    formData[field.id] !== undefined
                      ? formData[field.id]
                      : field.value || ''
                  }
                  className="w-full border border-[#6B46C1] rounded p-2 
                             bg-transparent disabled:bg-transparent 
                             text-[#6B46C1] focus:outline-none focus:ring-1 focus:ring-[#6B46C1] focus:border-[#6B46C1]"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ---- Delete Account ---- */}
      <DeleteAccountCard deleteMutation={deleteMutation} />
    </div>
  )
}
