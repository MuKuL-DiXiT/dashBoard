import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'

export default function Home() {
  const router = useRouter()
  
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      router.push('/dashboard')
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-8">Dashboard App</h1>
        <div className="space-y-4">
          <Link 
            href="/login"
            className="block w-full text-center py-3 px-6 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            Login
          </Link>
          <Link 
            href="/signup"
            className="block w-full text-center py-3 px-6 border-2 border-black text-black rounded-lg hover:bg-gray-50 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}
