"use client";

import { useState } from "react";
import Link from "next/link";
import { signInWithMagicLink } from "@/actions/auth";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Form to request a passwordless magic-link email. */
export default function MagicLinkPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // A new key per result re-inserts the message, so a repeated one is announced again.
  const [resultKey, setResultKey] = useState(0);

  async function handleSubmit(formData: FormData) {
    setMessage(null);
    setError(null);
    const result = await signInWithMagicLink(formData);
    if (result?.error) setError(result.error);
    if (result?.success) setMessage(result.success);
    setResultKey((k) => k + 1);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle as="h1">Magic link login</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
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
            <SubmitButton className="w-full">Send magic link</SubmitButton>
          </form>
          <div role="status">
            {message && (
              <p key={resultKey} className="mt-4 text-sm text-green-700">
                {message}
              </p>
            )}
          </div>
          {error && (
            <p key={resultKey} role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}
        </CardContent>
      </Card>
      <p className="mt-4 text-center text-sm">
        <Link href="/login" className="underline">
          Back to login
        </Link>
      </p>
    </div>
  );
}
