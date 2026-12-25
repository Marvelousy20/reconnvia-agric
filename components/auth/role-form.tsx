"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { signInSchema, type SignInValues } from "@/lib/validation";

export function RoleForm({ mode }: { mode: "sign-in" | "register" }) {
  const [attempted, setAttempted] = useState(false);
  const form = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { role: "buyer", email: "", password: "" },
  });

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={form.handleSubmit(() => {
        form.setValue("password", "");
        setAttempted(true);
      })}
    >
      <Field label="I am a" htmlFor="role" error={form.formState.errors.role?.message}>
        <Select id="role" {...form.register("role")}>
          <option value="buyer">Commercial buyer</option>
          <option value="supplier">Farmer, cooperative or aggregator</option>
        </Select>
      </Field>
      <Field label="Email" htmlFor="email" error={form.formState.errors.email?.message}>
        <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
      </Field>
      <Field
        label="Password"
        htmlFor="password"
        error={form.formState.errors.password?.message}
        hint="Passwords are not stored."
      >
        <Input
          id="password"
          type="password"
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          {...form.register("password")}
        />
      </Field>
      <Button type="submit">{mode === "register" ? "Continue" : "Continue"}</Button>
      {attempted ? (
        <p className="text-sm text-forest" role="status">
          This form does not create an account or sign you in. You can prepare a sourcing request
          or supplier profile without signing in.
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3 pt-2">
        <ButtonLink href="/buyer/requests/new" variant="secondary">
          Prepare a request
        </ButtonLink>
        <ButtonLink href="/supplier/profile" variant="secondary">
          Prepare a profile
        </ButtonLink>
      </div>
      <p className="text-sm text-muted">
        {mode === "register" ? (
          <>
            Already preparing locally?{" "}
            <Link href="/sign-in" className="font-semibold text-forest">
              Sign in
            </Link>
          </>
        ) : (
          <>
            Need a starting point?{" "}
            <Link href="/register" className="font-semibold text-forest">
              Register
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
