
import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Wishlist',
  description: 'View and manage your saved items at Gold Brand.',
  robots: {
    index: false,
    follow: false,
  },
}

import WishlistClient from '~/components/wishlist/WishlistClient'


export default function WishlistPage() {
  return <WishlistClient />
}