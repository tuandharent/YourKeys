import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({
        error: 'Environment variables not set'
      }, { status: 500 });
    }
    
    // Test direct fetch to Supabase
    const apiUrl = `${supabaseUrl}/rest/v1/api_keys?select=*&limit=1`;
    
    console.log('Testing direct fetch to:', apiUrl);
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('Error response:', errorText);
      return NextResponse.json({
        error: 'Supabase request failed',
        status: response.status,
        details: errorText
      }, { status: 500 });
    }
    
    const data = await response.json();
    console.log('Success data:', data);
    
    return NextResponse.json({
      success: true,
      message: 'Direct fetch to Supabase successful',
      data: data
    });
    
  } catch (error) {
    console.error('Direct fetch error:', error);
    return NextResponse.json({
      error: 'Direct fetch failed',
      details: error.message,
      stack: error.stack
    }, { status: 500 });
  }
}
