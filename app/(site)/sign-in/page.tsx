import type { Metadata } from "next";
import { RoleForm } from "@/components/auth/role-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Choose a role and continue to local Reconnvia workspace preparation.",
};

export default function SignInPage() {
  return (
    <div className="container-page section-pad">
      <div className="mx-auto max-w-lg rounded-2xl border border-line bg-surface p-6">
        <p className="kicker">Sign in</p>
        <h1 className="mt-3 text-3xl">Continue to your workspace</h1>
        <p className="mt-3 text-muted">
          Choose a role to continue. Buyer and supplier workspaces save drafts in this browser
          session. Passwords are not stored.
        </p>
        <div className="mt-6">
          <RoleForm mode="sign-in" />
        </div>
      </div>
    </div>
  );
}
