# Teachmate V2

## Run locally

1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`. This installs React, Vite, and the Supabase client and creates a fresh package lock.
4. Create a `.env` file in this folder using `.env.example` as the template. Add your Supabase Project URL and publishable key.
5. Run `npm run dev` and open the localhost URL.

## Supabase configuration

- Supabase client: `src/supabase.js`
- Environment variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Never put a Supabase `service_role` or secret key in this frontend project.
- `.env` is excluded by `.gitignore`; do not commit it.

The Supabase client is prepared, but the existing app still uses browser local storage for its current lessons, questions, and papers. Database tables, real authentication, and role-based access have not yet been connected. We will add those in a later, tested migration step without removing the existing features.

## Existing app

- Lessons and sample questions: `src/data.js`
- Screens and current app behavior: `src/App.jsx`
- Styles: `src/style.css`
- Data is currently saved in the browser. Use the in-app backup/restore controls to move existing data.
