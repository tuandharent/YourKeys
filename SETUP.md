# 🚀 YourKeys Manager - Setup Guide

Detailed setup guide to run YourKeys Manager on your machine.

## 📋 System Requirements

- **Node.js**: Version 18 or higher
- **Yarn** or **npm**: Package manager
- **Git**: To clone repository
- **Supabase account**: Free
- **Google account**: For OAuth login

## 🔧 Step 1: Install dependencies

```bash
# Install dependencies
yarn install
# or
npm install
```

## 🗄️ Step 2: Setup Supabase

### 2.1 Create Supabase project
1. Visit [supabase.com](https://supabase.com)
2. Sign up/login to account
3. Create new project
4. Choose nearest region (Singapore for Vietnam)

### 2.2 Create database table
1. Go to **SQL Editor** in Supabase dashboard
2. Run the following script:

```sql
-- Create api_keys table
create table api_keys (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text not null,
  key text not null unique,
  usage integer default 0,
  created_at timestamp with time zone default now(),
  last_used_at timestamp with time zone
);

-- Create users table (if needed)
create table users (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  name text,
  image text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security (RLS)
alter table api_keys enable row level security;
alter table users enable row level security;

-- Create policies (allow users to read/write their own data)
create policy "Users can view their own api_keys" on api_keys
  for select using (auth.uid()::text = id::text);

create policy "Users can insert their own api_keys" on api_keys
  for insert with check (auth.uid()::text = id::text);

create policy "Users can update their own api_keys" on api_keys
  for update using (auth.uid()::text = id::text);

create policy "Users can delete their own api_keys" on api_keys
  for delete using (auth.uid()::text = id::text);
```

### 2.3 Get connection information
1. Go to **Settings** > **API**
2. Copy **Project URL** and **anon public key**

## 🔐 Step 3: Setup Google OAuth

### 3.1 Create Google OAuth App
1. Visit [Google Cloud Console](https://console.cloud.google.com)
2. Create new project or select existing project
3. Go to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth 2.0 Client IDs**
5. Select **Web application**
6. Add **Authorized redirect URIs**:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)

### 3.2 Get Client ID and Secret
1. Copy **Client ID** and **Client Secret**

## ⚙️ Step 4: Configure Environment Variables

1. Copy `env.example` file to `.env.local`:
```bash
cp env.example .env.local
```

2. Update `.env.local` with real information:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# NextAuth Configuration
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Create NEXTAUTH_SECRET:
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Or using OpenSSL
openssl rand -base64 32
```

## 🚀 Step 5: Run application

```bash
# Development mode
yarn dev
# or
npm run dev
```

Open browser and visit: `http://localhost:3000`

## 🎯 Step 6: Check functionality

1. **Homepage**: Check new interface
2. **Login**: Click "Sign In" and login with Google
3. **Dashboard**: Visit `/api-keys` to manage API keys
4. **Create new API key**: Test key creation function

## 🐛 Troubleshooting

### Error "client_id is required"
- Check `GOOGLE_CLIENT_ID` in `.env.local`
- Ensure Google OAuth app is configured correctly

### Supabase connection error
- Check `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Ensure `api_keys` table has been created

### NextAuth error
- Check `NEXTAUTH_SECRET` and `NEXTAUTH_URL`
- Ensure redirect URI in Google OAuth is correct

### Port 3000 is already in use
```bash
# Use different port
yarn dev --port 3001
```

## 📱 Production Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository with Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXTAUTH_SECRET=your-production-secret
NEXTAUTH_URL=https://yourdomain.com
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

---

**Good luck with your setup! 🎉**