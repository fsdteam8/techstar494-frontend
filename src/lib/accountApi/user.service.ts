import api from '@/lib/accountApi/axios'

export const getUserProfile = async () => {
  const { data } = await api.get('/user/profile')
  return data.data
}

export const updateUserProfile = async (formData: FormData) => {
  const { data } = await api.put('/user/update-profile', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return data
}

export const deleteUserProfile = async () => {
  const { data } = await api.put('/user/delete-profile')
  if (!data?.success) {
    throw new Error(data?.message || 'Delete failed')
  }
  return data
}
