'use client'

import { useEffect, useState } from 'react'

type Payment = {
  _id: string
  orderId: {
    _id: string
    product: {
      _id: string
      name: string
      id: string
    }
    totalAmount: number
    purchaseDate: string
  }
  userId: {
    userName: string
    points: number
  }
  amount: number
}

export default function PurchaseHistoryPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/payment/all-payment`
        )
        const data = await res.json()
        if (data.success) {
          setPayments(data.data)
        }
      } catch (error) {
        console.error('Error fetching payments:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchPayments()
  }, [])

  return (
    <div className="mt-6">
      {loading ? (
        <p>Loading...</p>
      ) : payments.length === 0 ? (
        <p className="text-center text-purple-600">
          No purchase history available.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-[#6B46C1]">
            <thead className="bg-[#6B46C1] text-white">
              <tr>
                <th className="px-4 py-2 text-left">Product Name</th>
                <th className="px-4 py-2 text-left">Product ID</th>
                <th className="px-4 py-2 text-left">Amount</th>
                <th className="px-4 py-2 text-left">Purchase Date</th>
                <th className="px-4 py-2 text-left">Points</th>
              </tr>
            </thead>
            <tbody className="bg-[#F0EDF9] text-black">
              {payments.map((payment) => (
                <tr key={payment._id} className="border-t border-[#6B46C1]">
                  <td className="px-4 py-2">{payment.orderId.product.name}</td>
                  <td className="px-4 py-2">{payment.orderId.product.id}</td>
                  <td className="px-4 py-2">${payment.amount.toFixed(2)}</td>
                  <td className="px-4 py-2">
                    {new Date(
                      payment.orderId.purchaseDate
                    ).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2">{payment.userId.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
