# Input Stack — Setup Guide

Your personal daily operating system. Follow these steps exactly.

---

## Step 1 — Install Node.js

Go to **https://nodejs.org** and download the LTS version (the big green button). Install it. Then open Terminal and confirm:

```bash
node --version   # should show v20+
npm --version    # should show 10+
```

---

## Step 2 — Create Supabase Project

1. Go to **https://supabase.com** → Sign up / Log in
2. Click **New Project** → name it `input-stack` → pick a region close to you → set a strong password → Create
3. Wait ~2 minutes for it to provision
4. Go to **Project Settings → API** and copy:
   - **Project URL** (looks like `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

---

## Step 3 — Create the Database Tables

1. In your Supabase dashboard, go to **SQL Editor → New query**
2. Open the file `supabase/schema.sql` from this project
3. Paste its contents into the SQL editor and click **Run**
4. You should see "Success. No rows returned"

---

## Step 4 — Configure Environment Variables

In the `input-stack` folder, create a file called `.env`:

```
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...your-anon-key...
```

Replace the values with what you copied in Step 2.

---

## Step 5 — Run Locally

```bash
cd /Users/admin/input-stack
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. Enter your email to get a magic link.

---

## Step 6 — Deploy to Vercel

1. Go to **https://github.com** → create a free account if needed
2. Create a new repository called `input-stack` → push your code:

```bash
cd /Users/admin/input-stack
git init
git add -A
git commit -m "initial"
git remote add origin https://github.com/YOUR_USERNAME/input-stack.git
git push -u origin main
```

3. Go to **https://vercel.com** → Sign up with GitHub → **New Project** → Import `input-stack`
4. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL` = your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` = your anon key
5. Click **Deploy** — Vercel builds and gives you a URL like `input-stack.vercel.app`

---

## Step 7 — Configure Supabase Auth Redirect

1. In Supabase dashboard → **Authentication → URL Configuration**
2. Set **Site URL** to your Vercel URL: `https://input-stack.vercel.app`
3. Add to **Redirect URLs**: `https://input-stack.vercel.app`
4. Click Save

Now magic links will redirect back to your deployed app.

---

## Step 8 — Add to Phone Home Screen

On iPhone: open your Vercel URL in Safari → Share button → **Add to Home Screen**

On Android: open in Chrome → three-dot menu → **Add to Home Screen**

It will behave like a native app.

---

## Scoring Reference

| Tier    | Adjusted % | XP Multiplier |
|---------|-----------|---------------|
| GOLD    | 90%+      | 1.0×          |
| SILVER  | 75–89%    | 0.5×          |
| BRONZE  | 55–74%    | 0.25×         |
| MISS    | <55%      | −50 XP flat   |

Each missed floor input subtracts 15% from your adjusted score.  
Bonus +15 XP when all 4 pillars have at least one check.
