# Reconnvia

Reconnvia is an AI-powered B2B agricultural sourcing and procurement platform. It is designed to connect commercial buyers with farmers, cooperatives and aggregators so businesses can prepare sourcing requests, review supplier information, compare quotations and coordinate orders.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run typecheck` — run TypeScript checks
- `npm run lint` — run ESLint

## Product surfaces

- Public website: Home, How it works, For buyers, For suppliers, Trust & verification, About, Contact, Privacy, Terms
- Buyer workspace: requests, supplier search, quotation comparison and orders
- Supplier workspace: profile, crop listings, relevant requests, quotations and orders

Workspace records are kept in the current browser session. See `private/HANDOVER.md` for remaining integration and legal decisions.

## Contact form email

The contact form sends to `enquiries@reconnvia.com` through Resend. Set `RESEND_API_KEY` in the Vercel project, and in `.env.local` to send from a local build. Use a key with sending access restricted to `reconnvia.com`. Without the key, the form shows an error instead of confirming delivery.
