import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

export async function GET() {
  try {
    // Test database connection
    const { data, error } = await supabase
      .from('messages')
      .select('count')
      .limit(1)

    if (error) throw error

    return NextResponse.json({ 
      status: 'success', 
      message: 'Database connection working',
      count: data?.length || 0
    })
  } catch (error) {
    console.error('Database test error:', error)
    return NextResponse.json({ 
      status: 'error', 
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
