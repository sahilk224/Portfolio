# Mohammad Sahil portfolio

Static site, no build step. Vercel serves it as is.

- `defaults.js` holds the starting content. Once you edit on the live site, content is saved to Supabase (`site_content` table, row `v2`) and that copy wins.
- `config.js` holds the Supabase URL, public anon key and the editor email allow-list. Never put a secret or service_role key in this repo.
- Edit: open `/login`, sign in with Google (sahilnaangi225@gmail.com), then press **Edit page**.
- Notes guestbook: run `supabase/notes.sql` once in the Supabase SQL editor.
