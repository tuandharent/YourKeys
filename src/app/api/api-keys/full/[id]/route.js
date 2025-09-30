import { NextResponse } from 'next/server';
import fetch from 'node-fetch';

// Get full API key
export async function GET(request, context) {
  try {
    // Await params before accessing its properties
    const { id } = await context.params;
    
    // Check if Supabase is configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    const apiUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/api_keys?id=eq.${id}&select=*`;
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ error: errorText }, { status: 500 });
    }

    const data = await response.json();

    if (!data || data.length === 0) {
      return NextResponse.json({ error: 'API key does not exist' }, { status: 404 });
    }

    // Return full key, not hidden
    return NextResponse.json(data[0]);
  } catch (error) {
    console.error('Error getting full API key:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
} 