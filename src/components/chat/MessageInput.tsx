'use client'

import { useState } from 'react'
import { Send, Loader2, Image } from 'lucide-react'
import ImageUpload from './ImageUpload'

interface MessageInputProps {
  onSendMessage: (content: string, messageType: 'text' | 'image', imageUrl?: string) => void
  sending: boolean
}

export default function MessageInput({ onSendMessage, sending }: MessageInputProps) {
  const [message, setMessage] = useState('')
  const [showImageUpload, setShowImageUpload] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !sending) {
      onSendMessage(message.trim(), 'text')
      setMessage('')
    }
  }

  const handleImageUpload = (imageUrl: string) => {
    onSendMessage('', 'image', imageUrl)
    setShowImageUpload(false)
  }

  return (
    <div className="bg-gray-900 border-t border-gray-700 p-4">
      {showImageUpload && (
        <div className="mb-4">
          <ImageUpload 
            onImageSelect={handleImageUpload}
            disabled={sending}
          />
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex gap-2">
        <button
          type="button"
          onClick={() => setShowImageUpload(!showImageUpload)}
          disabled={sending}
          className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Image size={16} />
        </button>
        
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          disabled={sending}
          className="flex-1 px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed placeholder-gray-400"
        />
        
        <button
          type="submit"
          disabled={!message.trim() || sending}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {sending ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Send size={16} />
          )}
          {sending ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  )
}
