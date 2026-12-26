export const site = {
  name: "Reconnvia",
  tagline: "Better sourcing. Stronger supply chains.",
  positioning: "AI-Powered Agricultural Procurement",
  description:
    "Reconnvia is an AI-powered agricultural procurement platform designed to connect businesses with suitable suppliers, simplify bulk produce sourcing and enable smarter purchasing decisions.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  enquiriesEmail: "enquiries@reconnvia.com",
} as const;

export const navItems = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/for-buyers", label: "For buyers" },
  { href: "/for-suppliers", label: "For suppliers" },
  { href: "/trust", label: "Trust" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = {
  product: [
    { href: "/how-it-works", label: "How it works" },
    { href: "/for-buyers", label: "For buyers" },
    { href: "/for-suppliers", label: "For suppliers" },
    { href: "/trust", label: "Trust & verification" },
    { href: "/buyer/requests/new", label: "Prepare a sourcing request" },
    { href: "/supplier/profile", label: "Prepare a supplier profile" },
  ],
  company: [
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact us" },
    { href: "/sign-in", label: "Sign in" },
    { href: "/register", label: "Register" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;
