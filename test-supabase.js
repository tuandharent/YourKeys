// Test Supabase connection
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://hbzlwjuokjdutzmlpftw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhiemx3anVva2pkdXR6bWxwZnR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkxNzg0NDcsImV4cCI6MjA3NDc1NDQ0N30.N1hPVMJ7KncjGaWz2aFk1CDl4FyOTbokT9nXAKklm-w';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test basic connection
    const { data, error } = await supabase
      .from('api_keys')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error('Supabase error:', error);
      console.log('Error details:', JSON.stringify(error, null, 2));
    } else {
      console.log('✅ Supabase connection successful!');
      console.log('Data:', data);
    }
  } catch (err) {
    console.error('Connection failed:', err);
  }
}

testConnection();
