-- Companies Table
create table public.companies (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  pan_number text,
  gst_status text check (gst_status in ('Active', 'Inactive', 'Not Applicable')),
  incorporation_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Filings Table
create table public.filings (
  id uuid default gen_random_uuid() primary key,
  company_id uuid references public.companies not null,
  filing_type text not null, -- e.g., 'GST_GSTR1', 'TDS_Q1', 'ROC_AOC4'
  due_date date not null,
  status text check (status in ('Pending', 'Completed', 'Overdue')) default 'Pending',
  completed_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies (Examples)
alter table public.companies enable row level security;
alter table public.filings enable row level security;

create policy "Users can view own companies" on public.companies
  for select using (auth.uid() = user_id);

create policy "Users can view own filings" on public.filings
  for select using ( auth.uid() = (select user_id from public.companies where id = company_id) );
