# SETU Design Concepts

Marketing website for SETU Design Concepts — an architecture, interior design, and project management consultancy (PMC) practice. Built with Next.js (App Router) and TypeScript.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Environment variables

See [`.env.example`](.env.example) for a template.

| Variable | Description | Default / Example |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical public site URL without a trailing slash | `https://www.setudesignconcepts.com` |
| `SMTP_USER` | GoDaddy Professional Email mailbox address for sending enquiries | - |
| `SMTP_PASSWORD` | SMTP mailbox password (secret; set in Vercel) | - |
| `SMTP_HOST` | Optional SMTP server hostname | `smtpout.secureserver.net` |
| `SMTP_PORT` | Optional SMTP server port (`465` uses SSL/TLS; other ports use STARTTLS) | `465` |
| `ENQUIRY_TO_EMAIL` | Optional recipient address(es) where enquiries arrive (comma-separated allowed) | Defaults to `SMTP_USER` |

## Enquiries

Enquiries are emailed via SMTP through the studio's GoDaddy Professional Email mailbox (`src/app/api/enquiries/route.ts`). When `SMTP_USER` and `SMTP_PASSWORD` are not configured, local development saves submissions to `.data/enquiries.jsonl` and production returns a 503 error. The contact drawer (`src/components/ContactDrawer.tsx`) sends both messages and meeting requests; meeting days, times and formats are set in `src/constants/enquiry.ts`.

## Deployment

Hosted on Vercel, which deploys `main` automatically. The domain is `setudesignconcepts.com` with `www` redirecting to it.
