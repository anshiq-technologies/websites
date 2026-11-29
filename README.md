# Anshiq Technologies websites

Two Astro sites, deployed on Vercel (business account) from this repository:

| Folder | Domain | Vercel root directory |
|---|---|---|
| `anshiq/` | www.anshiq.co.uk | `anshiq` |
| `frytill/` | www.frytill.com | `frytill` |

`npm install` then `npm run build` inside a folder. Content lives in `src/data/site.ts`.
Forms post to `/api/enquiry` (Vercel Function): it saves to Supabase table `web_enquiries`
(see `supabase-web-enquiries.sql`) and emails support@anshiq.co.uk. Secrets are set in Vercel, never in code.
