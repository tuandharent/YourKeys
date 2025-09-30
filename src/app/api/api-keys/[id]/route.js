import { NextResponse } from 'next/server';
import fetch from 'node-fetch';

// Get information of 1 API key
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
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

    // Hide full key
    const safeData = {
      ...data[0],
      key: data[0].key.substring(0, 8) + '...' + data[0].key.substring(data[0].key.length - 4)
    };

    return NextResponse.json(safeData);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Update API key information
export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name } = body; // Only allow updating name

    if (!name) {
      return NextResponse.json({ error: 'Missing name information' }, { status: 400 });
    }

    // Check if Supabase is configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    const apiUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/api_keys?id=eq.${id}`;
    
    const response = await fetch(apiUrl, {
      method: 'PATCH',
      headers: {
        'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({ name })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ error: errorText }, { status: 500 });
    }

    const data = await response.json();

    if (!data || data.length === 0) {
      return NextResponse.json({ error: 'API key does not exist' }, { status: 404 });
    }

    // Hide full key
    const safeData = {
      ...data[0],
      key: data[0].key.substring(0, 8) + '...' + data[0].key.substring(data[0].key.length - 4)
    };

    return NextResponse.json(safeData);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Regenerate API key
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    
    // Check if Supabase is configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    // Get current API key information
    const getUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/api_keys?id=eq.${id}&select=*`;
    
    const getResponse = await fetch(getUrl, {
      method: 'GET',
      headers: {
        'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    if (!getResponse.ok) {
      const errorText = await getResponse.text();
      return NextResponse.json({ error: errorText }, { status: 500 });
    }

    const existingKeys = await getResponse.json();

    if (!existingKeys || existingKeys.length === 0) {
      return NextResponse.json({ error: 'API key does not exist' }, { status: 404 });
    }

    const existingKey = existingKeys[0];

    // Create new API key with same prefix
    const prefix = existingKey.type === 'development' ? 'yk-dev-' : 'yk-prod-';
    const randomString = Array(32)
      .fill(0)
      .map(() => Math.random().toString(36).charAt(2))
      .join('');
    const newKey = prefix + randomString;

    console.log('Regenerating key:', { id, newKey });

    // Update key
    const updateUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/api_keys?id=eq.${id}`;
    
    const updateResponse = await fetch(updateUrl, {
      method: 'PATCH',
      headers: {
        'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        key: newKey,
        last_used_at: null
      })
    });

    if (!updateResponse.ok) {
      const errorText = await updateResponse.text();
      return NextResponse.json({ error: errorText }, { status: 500 });
    }

    const data = await updateResponse.json();

    // Return full key when regenerating
    return NextResponse.json(data[0]);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Delete API key
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    // Check if Supabase is configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json(
        { error: 'Supabase not configured' },
        { status: 500 }
      );
    }

    console.log('Deleting API key:', id);

    const apiUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/api_keys?id=eq.${id}`;
    
    const response = await fetch(apiUrl, {
      method: 'DELETE',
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

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
} 