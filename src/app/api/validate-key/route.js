import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export async function POST(request) {
  try {
    const body = await request.json();
    const { key } = body;
    
    if (!key) {
      return NextResponse.json(
        { message: 'Invalid API key' },
        { status: 400 }
      );
    }
    
    // Check directly from Supabase
    const { data, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('key', key)
      .single();
    
    if (error && error.code !== 'PGRST116') { // PGRST116 is "no data found" error
      console.error('Supabase error:', error);
      return NextResponse.json(
        { message: 'Invalid API key' },
        { status: 500 }
      );
    }
    
    if (!data) {
      return NextResponse.json({ message: 'Invalid API key' }, { status: 401 });
    }
    
    // Update usage count and last used time
    const { error: updateError } = await supabase
      .from('api_keys')
      .update({
        usage: (data.usage || 0) + 1,
        last_used_at: new Date().toISOString()
      })
      .eq('id', data.id);
    
    if (updateError) {
      console.warn('Unable to update API key usage information:', updateError);
    }
    
    return NextResponse.json({
      message: 'Valid API Key',
      valid: true,
      keyData: {
        id: data.id,
        name: data.name,
        type: data.type,
        usage: (data.usage || 0) + 1,
        createdAt: data.created_at
      }
    });
  } catch (error) {
    console.error('Error validating API key:', error);
    return NextResponse.json(
      { message: 'Invalid API key' },
      { status: 500 }
    );
  }
} 