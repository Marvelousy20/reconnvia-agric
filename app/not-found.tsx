import { ButtonLink } from "@/components/ui/button";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="container-page flex flex-1 flex-col justify-center py-20">
        <p className="kicker">Page not found</p>
        <h1 className="mt-3 text-4xl">This page is not available.</h1>
        <p className="mt-3 max-w-lg text-muted">
          The address may be incorrect, or the page may have moved. Return home to continue.
        </p>
        <div className="mt-6">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
