import type { Metadata } from "next";
import { RoleForm } from "@/components/auth/role-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Select a role and prepare a Reconnvia buyer or supplier workspace.",
};

export default function RegisterPage() {
  return (
    <div className="container-page section-pad">
      <div className="mx-auto max-w-lg rounded-2xl border border-line bg-surface p-6">
        <p className="kicker">Register</p>
        <h1 className="mt-3 text-3xl">Choose how you will use Reconnvia</h1>
        <p className="mt-3 text-muted">
          Submitting this form does not create an account. You can start with a sourcing request or
          supplier profile and keep those drafts in this browser session.
        </p>
        <div className="mt-6">
          <RoleForm mode="register" />
        </div>
      </div>
    </div>
  );
}
