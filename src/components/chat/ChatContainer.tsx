'use client'

import { useEffect } from 'react'
import { Message } from '@/lib/types'
import MessageBubble from './MessageBubble'

interface ChatContainerProps {
  messages: Message[]
  currentUser: 'Rasel' | 'Sabrin'
  onMarkAsRead: (messageId: string) => void
}

export default function ChatContainer({ messages, currentUser, onMarkAsRead }: ChatContainerProps) {
  // Mark messages as read when they come into view
  useEffect(() => {
    const unreadMessages = messages.filter(msg => 
      msg.sender_name !== currentUser && !msg.read_at
    )
    
    unreadMessages.forEach(msg => {
      onMarkAsRead(msg.id)
    })
  }, [messages, currentUser, onMarkAsRead])

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black">
      {messages.length === 0 ? (
        <div className="text-center text-gray-400 mt-8">
          <p className="text-lg">No messages yet</p>
          <p className="text-sm">Start your conversation!</p>
        </div>
      ) : (
        messages.map((message) => (
          <MessageBubble 
            key={message.id} 
            message={message} 
            currentUser={currentUser}
          />
        ))
      )}
    </div>
  )
}
