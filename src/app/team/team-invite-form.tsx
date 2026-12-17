"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inviteMember } from "@/actions/org";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CopyInviteButton } from "./copy-invite-button";

type InviteResult = {
  success?: boolean;
  inviteUrl?: string;
  emailWarning?: string;
  error?: string;
};

/** Form to invite a new member by email. */
export function TeamInviteForm() {
  const router = useRouter();
  const [result, setResult] = useState<InviteResult | null>(null);
  // A new key per result re-inserts the status text, so a repeated message is announced again.
  const [resultKey, setResultKey] = useState(0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite member</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-muted-foreground">
          Mailtrap team invite template must use{" "}
          <code className="text-xs">{"{{invite_link}}"}</code> and{" "}
          <code className="text-xs">{"{{org_name}}"}</code>.
        </p>
        <form
          action={async (fd) => {
            const r = await inviteMember(fd);
            setResult(r);
            setResultKey((k) => k + 1);
            if (r?.success) {
              router.refresh();
            }
          }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="off"
              spellCheck={false}
              required
            />
          </div>
          <SubmitButton>Send invite</SubmitButton>
        </form>
        {result?.error && (
          <p key={resultKey} role="alert" className="mt-4 text-sm text-red-600">
            {result.error}
          </p>
        )}
        <div role="status">
          {result?.success && (
            <div key={resultKey}>
              <p className="mt-4 text-sm text-green-700">Invite created</p>
              {result.emailWarning && (
                <p className="mt-3 text-sm text-amber-600">{result.emailWarning}</p>
              )}
            </div>
          )}
        </div>
        {result?.success && (
          <div className="mt-3 space-y-3">
            {result.inviteUrl && (
              <div className="flex items-center gap-2">
                <Input
                  readOnly
                  value={result.inviteUrl}
                  aria-label="Invite link"
                  className="font-mono text-xs sm:text-xs"
                />
                <CopyInviteButton inviteUrl={result.inviteUrl} />
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
