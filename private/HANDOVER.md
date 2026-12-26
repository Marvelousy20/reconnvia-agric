# Reconnvia handover

Public pages do not invent legal or commercial details. The following items still need owner confirmation before launch.

## Contact

- The contact form emails enquiries@reconnvia.com through Resend (`app/(site)/contact/actions.ts`). Replies go to the visitor.
- It needs `RESEND_API_KEY` in Vercel and reconnvia.com verified in Resend. Mail for the domain is hosted by Zoho, so leave the existing MX and SPF records in place.
- Spam protection is a hidden field and duplicate suppression. There is no rate limit; add a Vercel Firewall rule for POST requests to `/contact` if abuse appears.
- No phone number or postal address was provided.

## Legal

- The legal operator name, registered address and privacy contact are not confirmed.
- Privacy and Terms describe the current frontend behaviour only.
- No jurisdiction, liability cap or refund policy has been invented.
- Legal review is required before commercial launch.

## Commercial

- Produce prices and commercial terms are agreed between buyer and supplier.
- No platform subscription prices or commissions were published.
- Checkout, escrow, wallets and logistics booking are out of scope.

## AI positioning

- Reconnvia is positioned publicly as an AI-powered platform, by owner instruction. This replaces the "B2B agricultural procurement" eyebrow and the "do not market AI" guidance in `reconnvia_product_prompt.md`.
- No AI model or service is connected. `lib/domain/matching.ts` compares saved records using fixed rules, and quotation comparison is a side-by-side view.
- Public copy describes AI capabilities as designed or intended. The FAQ and Trust pages state how matching works in the workspace today. Update both when an AI service goes live.
- The Privacy Policy states that records are not sent to any AI service. Revise it before connecting one.
- Have the "AI-powered" claim reviewed against advertising rules in each launch market while these capabilities are unbuilt.

## Product

- Authentication, shared records, notifications, moderation and document storage are not connected.
- Workspace records stay in the browser session. Passwords are not stored.
- Supplier matching uses local records only. No live marketplace coverage is claimed.
- A pilot crop and sourcing corridor still need to be selected after customer validation.
