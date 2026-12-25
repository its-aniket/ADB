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
| `NEXT_PUBLIC_SITE_URL` | Canonical public site URL without a trailing slash | `https://setudesignconcepts.com` |
| `RESEND_API_KEY` | Resend API key for sending enquiry emails (secret; set in Vercel) | — |
| `ENQUIRY_TO_EMAIL` | Recipient address(es) where enquiries arrive (comma-separated allowed) | — |
| `ENQUIRY_FROM_EMAIL` | Sender address for enquiry emails (domain must be verified in Resend) | `"SETU Website <enquiries@setudesignconcepts.com>"` |

## Enquiries

Enquiries are emailed through Resend in production. Without the Resend and enquiry email environment variables configured, local development saves submissions to `.data/enquiries.jsonl` and production returns an error. The contact drawer (src/components/ContactDrawer.tsx) sends both messages and meeting requests; meeting days, times and formats are set in src/constants/enquiry.ts.

## Deployment

Hosted on Vercel, which deploys `main` automatically. The domain is `setudesignconcepts.com` with `www` redirecting to it.
