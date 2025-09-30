# 🗄️ Supabase Setup Guide

## Step 1: Create Supabase Project

1. **Sign up for Supabase:**
   - Go to [supabase.com](https://supabase.com)
   - Click "Start your project"
   - Sign up with GitHub or email

2. **Create new project:**
   - Click "New Project"
   - Select organization (or create new)
   - Set project name: `yourkeys-manager`
   - Choose region: `Southeast Asia (Singapore)` or nearest
   - Create strong database password (save this password!)

3. **Wait for project to be created** (about 2-3 minutes)

## Step 2: Get Credentials

1. **Go to Settings → API:**
   - Copy **Project URL** (format: `https://xxxxx.supabase.co`)
   - Copy **anon public** key (format: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

2. **Save this information to use in .env.local**

## Step 3: Create Database Table

1. **Go to SQL Editor:**
   - Click "SQL Editor" in sidebar
   - Click "New query"

2. **Run the following script:**

```sql
-- Create api_keys table in Supabase
create table api_keys (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text not null,
  key text not null unique,
  usage integer default 0,
  created_at timestamp with time zone default now(),
  last_used_at timestamp with time zone
);

-- Enable Row Level Security (RLS)
alter table api_keys enable row level security;

-- Create policy to allow all operations (for now)
-- You can restrict this later based on user authentication
create policy "Allow all operations on api_keys" on api_keys
  for all using (true);
```

3. **Click "Run" to create table**

## Step 4: Create .env.local file

1. **Create `.env.local` file in root directory:**

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# NextAuth Configuration
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Google OAuth Configuration (if needed)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

2. **Replace the values:**
   - `NEXT_PUBLIC_SUPABASE_URL`: Project URL from step 2
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Anon key from step 2
   - `NEXTAUTH_SECRET`: Create random string (can use: `openssl rand -base64 32`)

## Step 5: Test Setup

1. **Restart development server:**
   ```bash
   yarn dev
   ```

2. **Test API endpoint:**
   ```bash
   curl http://localhost:3000/api/api-keys
   ```

3. **Expected result:**
   - If setup is correct: `[]` (empty array - no data yet)
   - If setup is wrong: Error message about Supabase configuration

## Step 6: Create first API Key

1. **Open browser:** `http://localhost:3000`
2. **Click "Get Started Free"**
3. **Sign in with Google** (if Google OAuth is set up)
4. **Go to Dashboard:** `http://localhost:3000/api-keys`
5. **Click "Create New Key"**
6. **Fill in information and create key**

## Troubleshooting

### Error "Supabase not configured"
- Check if `.env.local` file exists
- Check if variable names are correct (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)
- Restart server after creating .env.local

### Error "relation 'api_keys' does not exist"
- Haven't run SQL script to create table
- Go to SQL Editor and run script again

### Error "permission denied"
- Check if RLS policy has been created
- Run the policy creation part in SQL script again

### Error "invalid JWT"
- Check if SUPABASE_ANON_KEY is correct
- Copy key again from Supabase dashboard

## Next Steps

After setup is complete, you can:
1. Create real API keys from UI
2. Test CRUD functions
3. Setup Google OAuth for login
4. Customize UI and add features

---

**Note:** The `.env.local` file contains sensitive information, do not commit to Git!
