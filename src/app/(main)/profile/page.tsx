import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Profile ',
  description: 'Manage your Gold Brand account, view orders, and update your preferences.',
  robots: {
    index: false,
    follow: false,
  },
}

import ProfilePage from '~/components/auth/ProfilePage'

export default function Profile() {
  return (
        <ProfilePage />
    )
}
