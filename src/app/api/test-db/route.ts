import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

export async function GET() {
  try {
    console.log('Testing database connection...')
    
    // Test basic connection
    const { data, error } = await supabase
      .from('messages')
      .select('count')
      .limit(1)

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ 
        status: 'error', 
        message: 'Database connection failed',
        error: error.message,
        details: error.details,
        hint: error.hint
      }, { status: 500 })
    }

    // Test insert (without actually inserting)
    const testMessage = {
      sender_name: 'Rasel',
      content: 'test',
      message_type: 'text'
    }

    console.log('Test message structure:', testMessage)

    return NextResponse.json({ 
      status: 'success', 
      message: 'Database connection working',
      count: data?.length || 0,
      testMessage: testMessage
    })
  } catch (error) {
    console.error('Test error:', error)
    return NextResponse.json({ 
      status: 'error', 
      message: 'Test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
