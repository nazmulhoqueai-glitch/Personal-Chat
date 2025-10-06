'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()
  const [selectedUser, setSelectedUser] = useState<'Rasel' | 'Sabrin'>('Rasel')

  const handleStartChat = () => {
    router.push(`/chat/${selectedUser.toLowerCase()}`)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="max-w-md mx-auto p-8 bg-gray-900 rounded-lg border border-gray-700">
        <h1 className="text-2xl font-bold text-white text-center mb-6">
          Personal Chat App
        </h1>
        
        <p className="text-gray-400 text-center mb-8">
          Choose who you are to start chatting
        </p>

        <div className="space-y-4">
          <div className="flex bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => setSelectedUser('Rasel')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedUser === 'Rasel'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Rasel
            </button>
            <button
              onClick={() => setSelectedUser('Sabrin')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedUser === 'Sabrin'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Sabrin
            </button>
          </div>

          <button
            onClick={handleStartChat}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Start Chatting
          </button>
        </div>

        <div className="mt-8 p-4 bg-gray-800 rounded-lg">
          <h3 className="text-white font-medium mb-2">How to share:</h3>
          <p className="text-gray-400 text-sm mb-2">
            After selecting your name, copy the URL and share it with your partner.
          </p>
          <p className="text-gray-500 text-xs">
            • Your messages will appear on the right<br/>
            • Their messages will appear on the left<br/>
            • Each person needs their own unique URL
          </p>
        </div>
      </div>
    </div>
  )
}