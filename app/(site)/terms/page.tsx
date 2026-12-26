import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the Reconnvia website and local procurement workspace.",
};

export default function TermsPage() {
  return (
    <article className="container-page section-pad">
      <div className="mx-auto max-w-[760px]">
        <p className="kicker">Terms of Service</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Terms of Service</h1>
        <p className="mt-5 text-lg text-muted">
          These terms describe the purpose of Reconnvia and the responsibilities of people who use
          the website and local workspace.
        </p>

        <section className="mt-10 space-y-3">
          <h2 className="text-2xl">Platform purpose</h2>
          <p className="text-muted">
            Reconnvia is an AI-powered B2B agricultural procurement platform. It is designed to help commercial
            buyers and agricultural suppliers organise requests, quotations and order information.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Authorised use</h2>
          <p className="text-muted">
            Use the platform for lawful commercial sourcing and supply. Do not submit misleading
            information, attempt to disrupt the service, or use another party’s details without
            authority.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Accurate listings</h2>
          <p className="text-muted">
            Buyers and suppliers are responsible for the accuracy of the requirements, profiles,
            availability, quotations and order updates they enter.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Independent commercial agreements</h2>
          <p className="text-muted">
            Produce prices, quality acceptance, payment and other commercial terms are agreed
            between buyer and supplier. A local order draft records those agreed details. It is not
            a binding external transaction by itself.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Verification limitations</h2>
          <p className="text-muted">
            Verification labels describe the scope of a review that has been recorded. They do not
            guarantee identity, stock, quality or performance. Read the{" "}
            <Link href="/trust" className="font-semibold text-forest underline">
              trust and verification
            </Link>{" "}
            page for more detail.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Matching and AI-assisted insights</h2>
          <p className="text-muted">
            Supplier matches, comparisons and any AI-assisted insights are provided to support your
            decision. They may be incomplete or inaccurate and are not professional advice. Check
            important details with the other party before you commit.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Payment and transport</h2>
          <p className="text-muted">
            Buyers and suppliers arrange payment and transport directly. Reconnvia does not provide
            checkout, escrow, wallets or logistics booking.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Issue reporting</h2>
          <p className="text-muted">
            If a listing, quotation or order detail appears incorrect, you can prepare an issue
            report in the workspace or contact Reconnvia through the contact page.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Applicable rights</h2>
          <p className="text-muted">
            These terms do not limit any rights that cannot be limited under applicable law.
          </p>
        </section>
      </div>
    </article>
  );
}
