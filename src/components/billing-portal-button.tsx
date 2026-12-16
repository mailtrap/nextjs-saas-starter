"use client";

import { useState } from "react";
import { openBillingPortal } from "@/actions/billing";
import { SubmitButton } from "@/components/ui/submit-button";

/** Button that opens the Stripe Customer Portal for the current user. */
export function BillingPortalButton() {
  const [error, setError] = useState<string | null>(null);
  // A new key per result re-inserts the message, so a repeated one is announced again.
  const [resultKey, setResultKey] = useState(0);

  return (
    <div>
      <form
        action={async () => {
          try {
            await openBillingPortal();
          } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to open portal");
            setResultKey((k) => k + 1);
          }
        }}
      >
        <SubmitButton variant="outline">Manage billing in Stripe</SubmitButton>
      </form>
      {error && (
        <p key={resultKey} role="alert" className="mt-2 text-sm text-muted-foreground">
          {error}
        </p>
      )}
    </div>
  );
}
