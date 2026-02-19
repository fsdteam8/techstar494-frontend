'use client'

import { useQuery } from '@tanstack/react-query'
import ContentViewer from './ContentViewer'
import { Loader2, AlertCircle } from 'lucide-react'
import TreeWrapper from '@/providers/tree-wrapper'

interface RichTextProps {
  type:
    | 'terms-conditions'
    | 'privacy-policy'
    | 'legality'
    | 'refund-policy'
    | 'fda'
    | 'labs'
}

export const RichText: React.FC<RichTextProps> = ({ type }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['legal-document', type],
    queryFn: async () => {
      const endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/legal-documents/${type}`

      const res = await fetch(endpoint)
      if (!res.ok) throw new Error('Failed to fetch legal document')
      return res.json()
    },
  })

  if (isLoading)
    return (
      <div className="container w-full min-h-[400px] flex flex-col justify-center items-center">
        <Loader2 className="animate-spin text-primary w-6 h-6 mb-2" />
        <p className="text-black/70">Please wait...</p>
      </div>
    )

  if (isError)
    return (
      <div className="container w-full min-h-[400px] flex flex-col justify-center items-center text-red-600 gap-2">
        <AlertCircle className="w-8 h-8" />
        <p className="font-medium text-lg">Something went wrong!</p>
        <p className="text-sm text-red-500/70">
          We couldn’t load this document. Please try again later.
        </p>
      </div>
    )

  return (
    <div className="pt-5">
      <TreeWrapper>
        <ContentViewer content={data?.data?.content || ''} />
      </TreeWrapper>
    </div>
  )
}
