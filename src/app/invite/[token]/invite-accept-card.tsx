"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { acceptInvite } from "@/actions/org";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  token: string;
  orgName: string;
};

/** Client form to accept a pending team invite. */
export function InviteAcceptCard({ token, orgName }: Props) {
  const [error, setError] = useState<string | null>(null);
  // A new key per result re-inserts the message, so a repeated one is announced again.
  const [resultKey, setResultKey] = useState(0);
  const router = useRouter();
  const redirectPath = `/invite/${token}`;
  const authQuery = `?redirect=${encodeURIComponent(redirectPath)}`;

  async function handleSubmit() {
    setError(null);
    const result = await acceptInvite(token);
    if (result?.error) {
      setError(result.error);
      setResultKey((k) => k + 1);
      return;
    }
    router.refresh();
    router.push("/team");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle as="h1">Accept team invite</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            You have been invited to join <strong>{orgName}</strong>.
          </p>
          <form action={handleSubmit}>
            {error && (
              <p key={resultKey} role="alert" className="mb-3 text-sm text-red-600">
                {error}
              </p>
            )}
            <SubmitButton className="w-full">Join organization</SubmitButton>
          </form>
          <p className="text-center text-sm text-muted-foreground">
            <Link href={`/login${authQuery}`} className="underline">
              Log in
            </Link>
            {" · "}
            <Link href={`/signup${authQuery}`} className="underline">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
