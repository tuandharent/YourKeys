import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('Test API route called');
    
    // Test environment variables
    const hasUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
    const hasKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    console.log('Environment check:', { hasUrl, hasKey });
    
    if (!hasUrl || !hasKey) {
      return NextResponse.json({
        error: 'Environment variables not set',
        hasUrl,
        hasKey
      }, { status: 500 });
    }
    
    // Test Supabase import
    let supabase;
    try {
      const { supabase: supabaseClient } = await import('../../../lib/supabase');
      supabase = supabaseClient;
      console.log('Supabase client imported successfully');
    } catch (importError) {
      console.error('Import error:', importError);
      return NextResponse.json({
        error: 'Failed to import Supabase client',
        details: importError.message
      }, { status: 500 });
    }
    
    // Test basic query
    try {
      console.log('Attempting Supabase query...');
      const { data, error } = await supabase
        .from('api_keys')
        .select('*')
        .limit(1);
      
      console.log('Query result:', { data, error });
      
      if (error) {
        return NextResponse.json({
          error: 'Supabase query error',
          details: error.message,
          code: error.code
        }, { status: 500 });
      }
      
      return NextResponse.json({
        success: true,
        message: 'Supabase connection working',
        data: data
      });
      
    } catch (queryError) {
      console.error('Query error:', queryError);
      return NextResponse.json({
        error: 'Query failed',
        details: queryError.message,
        stack: queryError.stack
      }, { status: 500 });
    }
    
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({
      error: 'API error',
      details: error.message,
      stack: error.stack
    }, { status: 500 });
  }
}
