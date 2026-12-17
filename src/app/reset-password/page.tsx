"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { requestPasswordReset, updatePassword } from "@/actions/auth";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Password reset request and new-password forms. */
export default function ResetPasswordPage() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  // A new key per result re-inserts the message, so a repeated one is announced again.
  const [resultKey, setResultKey] = useState(0);

  return (
    <div className="mx-auto max-w-md space-y-6 px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle as="h1">Reset password</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            action={async (fd) => {
              const r = await requestPasswordReset(fd);
              setMessage(r?.success ?? r?.error ?? null);
              setResultKey((k) => k + 1);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                required
              />
            </div>
            <SubmitButton className="w-full">Send reset link</SubmitButton>
          </form>
          <div role="status">
            {message && (
              <p key={resultKey} className="mt-4 text-sm text-muted-foreground">
                {message}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Set new password</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            action={async (fd) => {
              const r = await updatePassword(fd);
              if (r?.success) router.push("/dashboard");
              if (r?.error) {
                setMessage(r.error);
                setResultKey((k) => k + 1);
              }
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="password">New password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
              />
            </div>
            <SubmitButton className="w-full">Update password</SubmitButton>
          </form>
        </CardContent>
      </Card>

      <p className="text-center text-sm">
        <Link href="/login" className="underline">
          Back to login
        </Link>
      </p>
    </div>
  );
}
