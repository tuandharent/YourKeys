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