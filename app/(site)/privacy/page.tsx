import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Reconnvia handles information provided through the website and local workspace.",
};

export default function PrivacyPage() {
  return (
    <article className="container-page section-pad">
      <div className="mx-auto max-w-[760px]">
        <p className="kicker">Privacy Policy</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Privacy Policy</h1>
        <p className="mt-5 text-lg text-muted">
          This policy explains how information is handled when you use the Reconnvia website and
          local workspace tools.
        </p>

        <section className="mt-10 space-y-3">
          <h2 className="text-2xl">Information you provide</h2>
          <p className="text-muted">
            You may enter contact details, organisation information, supplier profile details,
            sourcing requirements, quotations, order notes and issue reports. Optional photos may be
            selected for a supplier profile preview.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Purposes</h2>
          <p className="text-muted">
            Workspace information is used to prepare procurement workflows and keep local drafts. It
            is not used to create a live account. Details you submit through the contact form are
            used to read and answer your enquiry.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Storage and retention</h2>
          <p className="text-muted">
            Workspace records are stored in this browser session. They remain until you reset the
            workspace or the browser session ends. Passwords entered on sign-in or registration
            screens are not stored. Contact form messages are delivered to our enquiries mailbox and
            kept there as email correspondence.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Sharing</h2>
          <p className="text-muted">
            Workspace records stay in the browser you are using. This website does not send
            procurement records to a remote service, including any AI service. When you submit the
            contact form, your name, email, organisation, enquiry type and message are sent to us
            through Resend, our email delivery provider, and received by our email hosting provider.
            If you download a copy, that file is saved on your device.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Security</h2>
          <p className="text-muted">
            Because workspace records are kept in the current browser session, anyone with access to that
            device and browser may be able to view them. Avoid entering sensitive documents or
            credentials.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Your rights</h2>
          <p className="text-muted">
            Depending on applicable law, you may have rights to access, correct or delete personal
            information. You can delete local workspace records with the reset control in the
            workspace. For enquiries you have sent us, or other privacy questions, use the contact
            page.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl">Contact</h2>
          <p className="text-muted">
            Privacy enquiries can be sent through the{" "}
            <Link href="/contact?topic=privacy" className="font-semibold text-forest underline">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
