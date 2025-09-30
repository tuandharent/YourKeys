// Test direct insert to Supabase
const fetch = require('node-fetch');

const supabaseUrl = 'https://hbzlwjuokjdutzmlpftw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhiemx3anVva2pkdXR6bWxwZnR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkxNzg0NDcsImV4cCI6MjA3NDc1NDQ0N30.N1hPVMJ7KncjGaWz2aFk1CDl4FyOTbokT9nXAKklm-w';

async function testInsert() {
  try {
    console.log('Testing direct insert to Supabase...');
    
    const testData = {
      name: 'Test Key from Node',
      type: 'development',
      key: 'yk-dev-test123456789'
    };
    
    const response = await fetch(`${supabaseUrl}/rest/v1/api_keys`, {
      method: 'POST',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify([testData])
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    const responseText = await response.text();
    console.log('Response body:', responseText);
    
    if (!response.ok) {
      console.error('Insert failed:', responseText);
    } else {
      console.log('✅ Insert successful!');
    }
    
  } catch (error) {
    console.error('Error:', error);
  }
}

testInsert();
