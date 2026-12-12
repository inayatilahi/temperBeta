# LAUNCH_HANDOFF.md — Your 5 Steps to Put Temper Live ($0 Budget)

All application code, Dark Study Almanac UI, Notion-style To-Do List, 6 Micro-Widgets, PDF.js + BM25 search engine, and database security rules are ready.

Follow these 5 steps once to launch publicly at **$0 cost** using your **GitHub Student Developer Pack**.

---

## Step 1: Create Your Free Supabase Backend (No Credit Card Required)
1. Go to [https://supabase.com](https://supabase.com) and sign in with **GitHub**.
2. Click **New Project**, name it `temper`, choose **Mumbai (ap-south-1)** (best latency for India), set a strong database password, and wait ~2 minutes for provisioning.
3. Open **SQL Editor** in the left sidebar → click **New Query**.
4. Open `supabase/SETUP_ALL.sql` from this project folder, copy its entire contents, paste into SQL Editor, and click **Run**.
   - This creates all 9 tables, turns on Row Level Security (`RLS`) on every user table, creates the `user-pdfs` (private) and `exam-papers` (public) storage buckets, and seeds all **853 verified Delhi DoE & CBSE 2026–27 Class 9–12 chapters**.
5. Go to **Connect** (top bar → **App Frameworks → Next.js**) or **Project Settings → Data API** & **Project Settings → API Keys**, and copy:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`, looks like `https://<ref>.supabase.co`)
   - **Publishable key** (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, starts with `sb_publishable_...` — `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY` also works)
6. Optional (Google Login): In **Authentication → Sign In / Providers → Google**, toggle on and add your Google OAuth Client ID/Secret when ready. Email/Password login works immediately out of the box!

*(Local test tip: Copy `.env.example` to `.env.local`, paste those 2 values, and run `npm.cmd run dev`.)*

---

## Step 2: Push This Project to a Private GitHub Repository
1. Go to [https://github.com/new](https://github.com/new), name the repo `temper`, select **Private** (free with your Student Pack), and create it.
2. In PowerShell inside `temper-v1`, run:
   ```powershell
   git remote add origin https://github.com/<YOUR_USERNAME>/temper.git
   git branch -M main
   git push -u origin main
   ```

---

## Step 3: Deploy Free on Vercel (Hobby Plan)
1. Go to [https://vercel.com](https://vercel.com) and sign in with **GitHub**.
2. Click **Add New → Project** and import your `temper` repository.
3. Expand **Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL` = *(your Supabase Project URL from Data API / Connect)*
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = *(your `sb_publishable_...` key)*
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.me` *(or your temporary `.vercel.app` URL first)*
4. Click **Deploy**. In ~1 minute, your app is live on HTTPS.

---

## Step 4: Connect Your Free GitHub Student Pack Domain
1. Log into [https://education.github.com/pack](https://education.github.com/pack) and claim your **1-year free domain** from **Namecheap** (`.me`), **Get.tech** (`.tech`), or **Name.com**.
2. In Vercel → **Project Settings → Domains**, type your domain (e.g., `temperstudy.me`) and click **Add**.
3. Copy the DNS records Vercel shows (`A` record `76.76.21.21` and/or `CNAME` for `www`) into your domain registrar's DNS panel.
4. Once SSL turns green, copy your final `https://your-domain.me` URL into:
   - Vercel Environment Variables (`NEXT_PUBLIC_SITE_URL`) and redeploy once.
   - Supabase → **Authentication → URL Configuration → Site URL** (`https://your-domain.me`) and **Redirect URLs** (`https://your-domain.me/**`).

---

## Step 5: Upload Real Delhi DoE / Sample Paper PDFs + Security Check
1. In Supabase → **Storage → `exam-papers`**, upload real Delhi DoE / CBSE sample question paper PDFs (no marking schemes), e.g. `class-12/commerce/055-doe-midterm-2026.pdf`.
2. Register each uploaded PDF in `public.exam_papers` using the SQL template in `supabase/seed/002_sample_exam_papers_template.sql`.
3. **2-Account Security Check:** Sign up with two different emails (Student A and Student B), upload a PDF in Student A's Library, and confirm Student B sees zero files from Student A.
