export interface Message {
  id: string
  sender_name: 'Rasel' | 'Sabrin'
  content: string
  message_type: 'text' | 'image'
  image_url?: string
  created_at: string
  read_at?: string
}

export interface NewMessage {
  sender_name: 'Rasel' | 'Sabrin'
  content: string
  message_type: 'text' | 'image'
  image_url?: string
}
