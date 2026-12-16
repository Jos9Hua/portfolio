# Portfolio site

Bilingual (French / English) marketing site built with Next.js. `index-v3.html` is the original static page, kept for reference only.

## Run locally

```sh
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

`npm run lint` checks the code and `npm run build` makes a production build.

## Edit the site

| To change | Edit |
|---|---|
| Text | `src/content/fr.ts` and `src/content/en.ts` |
| Brand name | `src/lib/site.ts` |
| Page URLs | `src/lib/routes.ts`, plus the matching folder in `src/app` |
| Styles | `src/app/globals.css` |

Before launch, replace every placeholder in the content files:

```sh
grep -rnE "À COMPLÉTER|TO COMPLETE" src
```

The privacy policy is a draft and should be reviewed by a qualified person.

## Contact form

Messages are sent with [Resend](https://resend.com). The form shows an error until the first three variables in `.env.example` are set. To use a branded sender, verify your domain in Resend.

## Deploy on Vercel

1. Push the project to a Git repository and import it in Vercel.
2. Add the variables from `.env.example` in Settings > Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to the public URL.
3. Deploy, then send yourself a test message.
4. Redeploy after changing any variable.

Optional: add a rate limit for `POST` requests to `/contact` and `/en/contact` in the Vercel Firewall.
