'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '~/components/ui/card'
import { Skeleton } from '~/components/ui/skeleton'
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar'
import { Heart, Lock, Mail, User } from 'lucide-react'
import { toast } from 'sonner'

interface UserProfile {
  username: string | null
  email: string | null
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const username = sessionStorage.getItem('username')
    const email = sessionStorage.getItem('userEmail')
    setProfile({ username, email })
    setIsLoading(false)
  }, [])

  const handleChangePassword = () => {
    router.push('/change-password')
  }

  const handleWishlist = () => {
    router.push('/wishlist')
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <Card className="bg-black border-gray-800">
        <div className="flex flex-col lg:flex-row min-h-[400px]">
          {/* Left Side - Header */}
          <CardHeader className="lg:w-1/3 flex flex-col items-center justify-center p-8 lg:border-r border-gray-800">
            <div className="flex flex-col items-center space-y-6">
              {isLoading ? (
                <Skeleton className="h-32 w-32 rounded-full bg-gray-700" />
              ) : (
                <Avatar className="h-32 w-32 ring-2 ring-yellow-600/30">
                  <AvatarImage src="/placeholder.svg?height=128&width=128" />
                  <AvatarFallback className="bg-yellow-600 text-black text-2xl font-bold">
                    {profile?.username?.slice(0, 2).toUpperCase() ?? 'U'}
                  </AvatarFallback>
                </Avatar>
              )}
              <div className="text-center">
                <CardTitle className="text-3xl text-white mb-2">My Profile</CardTitle>
                {isLoading ? (
                  <Skeleton className="h-6 w-40 bg-gray-700 mx-auto" />
                ) : (
                  <p className="text-yellow-600 font-medium text-lg">{profile?.username}</p>
                )}
              </div>
            </div>
          </CardHeader>

          {/* Right Side - Content */}
          <CardContent className="lg:w-2/3 p-8 flex flex-col justify-center">
            <div className="space-y-6">
              {/* User Info Section */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white mb-4">Account Information</h3>
                
                <div className="flex items-center space-x-4 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                  <User className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-400 mb-1">Username</p>
                    {isLoading ? (
                      <Skeleton className="h-5 w-32 bg-gray-700" />
                    ) : (
                      <p className="text-white font-medium">{profile?.username}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                  <Mail className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-400 mb-1">Email</p>
                    {isLoading ? (
                      <Skeleton className="h-5 w-48 bg-gray-700" />
                    ) : (
                      <p className="text-white font-medium">{profile?.email}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions Section */}
              <div className="space-y-4 pt-6 border-t border-gray-800">
                <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
                
                <div className="grid gap-3">
                  <Button
                    onClick={handleChangePassword}
                    disabled={isLoading}
                    className="w-full bg-white text-black hover:bg-gray-200 font-semibold h-12"
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Loading...</span>
                      </div>
                    ) : (
                      <>
                        <Lock className="h-4 w-4 mr-2" />
                        Change Password
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={handleWishlist}
                    variant="outline"
                    disabled={isLoading}
                    className="w-full border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-black font-semibold bg-transparent h-12"
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    Visit Wishlist
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </main>
  )
}