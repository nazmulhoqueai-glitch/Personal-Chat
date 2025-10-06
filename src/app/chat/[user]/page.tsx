'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { Message } from '@/lib/types'
import ChatContainer from '@/components/chat/ChatContainer'
import MessageInput from '@/components/chat/MessageInput'

export default function ChatPage() {
  const params = useParams()
  const [messages, setMessages] = useState<Message[]>([])
  const [currentUser, setCurrentUser] = useState<'Rasel' | 'Sabrin'>('Rasel')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Determine current user based on URL parameter
  useEffect(() => {
    const userParam = params.user as string
    if (userParam === 'rasel') {
      setCurrentUser('Rasel')
    } else if (userParam === 'sabrin') {
      setCurrentUser('Sabrin')
    } else {
      // Default to Rasel if invalid URL
      setCurrentUser('Rasel')
    }
  }, [params.user])

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Load messages on component mount
  useEffect(() => {
    loadMessages()
    
    // Set up real-time subscription with proper configuration
    const channel = supabase
      .channel('messages-channel', {
        config: {
          broadcast: { self: true },
          presence: { key: 'user' }
        }
      })
      .on('postgres_changes', 
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'messages' 
        },
        (payload) => {
          console.log('New message received:', payload.new)
          setMessages(prev => {
            // Check if message already exists to avoid duplicates
            const exists = prev.some(msg => msg.id === payload.new.id)
            if (exists) return prev
            return [...prev, payload.new as Message]
          })
        }
      )
      .on('postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'messages'
        },
        (payload) => {
          console.log('Message updated:', payload.new)
          setMessages(prev => 
            prev.map(msg => 
              msg.id === payload.new.id ? payload.new as Message : msg
            )
          )
        }
      )
      .subscribe((status) => {
        console.log('Subscription status:', status)
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const loadMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) throw error
      setMessages(data || [])
    } catch (error) {
      console.error('Error loading messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const sendMessage = async (content: string, messageType: 'text' | 'image' = 'text', imageUrl?: string) => {
    if (sending) return
    
    setSending(true)
    try {
      const { data, error } = await supabase
        .from('messages')
        .insert({
          sender_name: currentUser,
          content,
          message_type: messageType,
          image_url: imageUrl
        })
        .select()
        .single()

      if (error) throw error
      
      // Add message to local state immediately for better UX
      setMessages(prev => [...prev, data])
      
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setSending(false)
    }
  }

  const markAsRead = async (messageId: string) => {
    try {
      await supabase
        .from('messages')
        .update({ read_at: new Date().toISOString() })
        .eq('id', messageId)
    } catch (error) {
      console.error('Error marking message as read:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading messages...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 shadow-sm border-b border-gray-700 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-white">Personal Chat</h1>
            <p className="text-sm text-gray-400">Logged in as: {currentUser}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Share your link:</p>
            <p className="text-xs text-blue-400 font-mono">
              {typeof window !== 'undefined' ? window.location.href : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <ChatContainer 
          messages={messages} 
          currentUser={currentUser}
          onMarkAsRead={markAsRead}
        />
        <div ref={messagesEndRef} />
        <MessageInput 
          onSendMessage={sendMessage} 
          sending={sending}
        />
      </div>
    </div>
  )
}
