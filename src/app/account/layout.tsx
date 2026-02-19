import { ReactNode } from 'react'
import { Banner } from '@/components/shared/legalSection/Banner'
import AccountNav from './components/AccountNav'

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-gray-50 ">
      <Banner
        title="Your Profile"
        description="Your profile, your control - we protect your data and privacy."
        image="/profile-banner.jpg"
      />

      <div className="mt-8 md:mt-10 lg:mt-16 ">
        <h1 className="text-center text-2xl font-bold text-purple-600 py-6">
          Accounts
        </h1>

        <AccountNav />

        <div className="container mx-auto px-4 py-8">{children}</div>
      </div>
    </div>
  )
}
