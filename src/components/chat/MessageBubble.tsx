'use client'

import { Message } from '@/lib/types'
import { Check, CheckCheck } from 'lucide-react'

interface MessageBubbleProps {
  message: Message
  currentUser: 'Rasel' | 'Sabrin'
}

export default function MessageBubble({ message, currentUser }: MessageBubbleProps) {
  const isMyMessage = message.sender_name === currentUser
  
  // Format time using JavaScript's built-in methods
  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    })
  }

  // Get message status for read receipts
  const getMessageStatus = () => {
    if (!isMyMessage) return null
    
    if (message.read_at) {
      return <CheckCheck size={12} className="text-green-400" />
    } else {
      return <Check size={12} className="text-gray-400" />
    }
  }
  
  return (
    <div className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
        isMyMessage 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-800 text-white border border-gray-700'
      }`}>
        {message.message_type === 'image' && message.image_url ? (
          <div className="mb-2">
            <img 
              src={message.image_url} 
              alt="Shared image" 
              className="rounded-lg max-w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => window.open(message.image_url, '_blank')}
            />
          </div>
        ) : null}
        
        <p className="text-sm">{message.content}</p>
        
        <div className={`flex items-center justify-end gap-1 mt-1 ${
          isMyMessage ? 'text-blue-100' : 'text-gray-400'
        }`}>
          <span className="text-xs">
            {formatTime(message.created_at)}
          </span>
          {getMessageStatus()}
        </div>
      </div>
    </div>
  )
}
