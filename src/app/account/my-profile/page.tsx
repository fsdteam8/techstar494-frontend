import MyProfileClient from './_components/MyProfileClient'

export default function MyProfilePage() {
  // Server component, no client-side hooks
  return (
    <div className="container mx-auto py-10">
      <MyProfileClient />
    </div>
  )
}