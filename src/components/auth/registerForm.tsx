"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from "next/navigation";
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/solid';
import { Loader2 } from "lucide-react"


interface LoginResponse {
  success: boolean;
  message?: string;
  data?: {
    username: string;
    email: string;
  };
}

export default function LoginForm() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

     const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

        try {
            const response = await fetch("/api/user/register", {  // Changed to /user/login
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    email,
                    password,
                }),
            });

            const data = await response.json() as LoginResponse;

            if (response.ok && data.success && data.data) {
                
                router.push("/login");  // Adjust redirect path as needed for users
            } else {
                setError(data.message ?? "register failed");
            }
        } catch (error) {
            console.error("register error:", error);
            setError("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

  return (
     <div className="md:w-1/2 w-full h-[80vh] sm:h-full flex flex-col justify-center p-8 md:p-12 bg-black">
                        <form onSubmit={handleLogin} className="space-y-6 w-full">
                            <h2 className="text-[50px] text-center font-bold md:text-[60px] mb-[50px] text-white">YOUR ACCOUNT</h2>
                            {error && <p className="text-red-500 text-center">{error}</p>}
                             <div className="mb-4">
                                <label className="block text-white text-xl font-bold mb-2">Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    style={{ fontFamily: "'Formula Condensed', sans-serif" }}
                                    className="shadow appearance-none border-b border-r text-xl border-yellow-300 rounded w-full bg-black py-5 md:py-3 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
                                    placeholder="Enter your username"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-white text-xl font-bold mb-2">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{ fontFamily: "'Formula Condensed', sans-serif" }}
                                    className="shadow appearance-none border-b border-r text-xl border-yellow-300 rounded w-full bg-black py-5 md:py-3 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                            <div className="mb-6 relative">
                                <label className="block text-white text-xl font-bold mb-2">Password</label>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{ fontFamily: "'Formula Condensed', sans-serif" }}
                                    className="shadow appearance-none border-b border-r md:py-3 text-xl border-yellow-300 rounded w-full bg-black py-5 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
                                    placeholder="Enter your password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-[67px] transform -translate-y-1/2 text-yellow-300"
                                >
                                    {showPassword ? (
                                        <EyeSlashIcon className="h-8 w-8" />
                                    ) : (
                                        <EyeIcon className="h-8 w-8" />
                                    )}
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <button
                                    type="submit"
                                    className="bg-yellow-400 hover:bg-green-500 text-black font-bold py-2 px-8 md:px-6 rounded focus:outline-none focus:shadow-outline"
                                    disabled={loading}
                                >
                                     {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                           <span className='text-[28px]'> Signing Up...</span>
                                        </>
                                        ) : (
                                        <span className='text-[24px]'>REGISTER</span>
                                        )}
                                </button>
                            </div>
                        </form>
                        <div className="mt-6 pt-3 md:mt-[20px] flex justify-between border-t border-light-800 text-light-800 font-bold">
                                <div className=" text-[17px] md:text-[20px] ">
                                    <span>Already have an account?</span>
                                </div>
                            <Link
                                href="/login"
                                type="button"
                                className="hover:underline text-[17px] md:text-[20px] "
                            >
                               <span>BACK TO LOGIN</span>
                            </Link>
                        </div>
                    </div>
  )
}
