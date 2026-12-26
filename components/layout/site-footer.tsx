import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { footerNav, site } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted">
            The AI-powered agricultural procurement platform for commercial buyers, farmers,
            cooperatives and aggregators.
          </p>
        </div>
        <FooterGroup title="Platform" items={footerNav.product} />
        <FooterGroup title="Company" items={footerNav.company} />
        <FooterGroup title="Legal" items={footerNav.legal} />
      </div>
      <div className="border-t border-line">
        <div className="container-page py-4 text-sm text-muted">
          © {site.name}. Clear requirements, comparable offers and shared order information.
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({
  title,
  items,
}: {
  title: string;
  items: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-muted hover:text-ink">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
