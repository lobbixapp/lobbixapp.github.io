# Lobbi Headquarters

One screen for the founder, at `/hq/`. It uses the same sign-in as Lobbi, and it needs the second sign-in step.

- `index.html`, `hq.css`, `app.js`: the page
- `office.js`: the 3D office, built from `src/office.js` with three.js
- The engine is in Supabase: schema `hq`, two database functions (`hq_state`, `hq_do`), one server function (`hq`) and one timed job (`lobbi-hq`)

To rebuild the office: `npm i three@0.170 esbuild && npx esbuild src/office.js --bundle --format=esm --minify --outfile=office.js`

To switch headquarters off without touching Lobbi: `select cron.unschedule('lobbi-hq')`.

Never put secret keys in this repository.
