"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  changePassword,
  deleteAccount,
  updateEmail,
  updateProfile,
} from "@/actions/settings";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";

type Props = {
  email: string;
  fullName: string;
};

/** Compact account settings: profile, email, password, and delete. */
export function SettingsForm({ email, fullName }: Props) {
  const router = useRouter();
  const deleteDialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(fullName);
  const [msg, setMsg] = useState<string | null>(null);
  const [msgTone, setMsgTone] = useState<"success" | "error">("success");
  // A new key per message re-inserts the node, so a repeated message is announced again.
  const [msgKey, setMsgKey] = useState(0);

  function notify(text: string, tone: "success" | "error" = "success") {
    setMsg(text);
    setMsgTone(tone);
    setMsgKey((k) => k + 1);
  }

  return (
    <>
      <div role="status">
        {msg && (
          <p
            key={msgKey}
            className={`mb-6 rounded-md border px-3 py-2 text-sm ${
              msgTone === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-border bg-muted/40 text-foreground"
            }`}
          >
            {msg}
          </p>
        )}
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Account</CardTitle>
            <p className="text-sm text-muted-foreground">
              Update your profile, email, or password.
            </p>
          </CardHeader>
          <CardContent className="divide-y divide-border p-0">
            <form
              action={async (fd) => {
                const r = await updateProfile(fd);
                if (r?.error) notify(r.error, "error");
                else {
                  setName(String(fd.get("fullName") ?? "").trim());
                  notify("Profile updated");
                  router.refresh();
                }
              }}
              className="space-y-3 px-6 py-5"
            >
              <Label htmlFor="fullName" className="text-sm font-medium">
                Full name
              </Label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Input
                  id="fullName"
                  name="fullName"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Your name"
                  className="sm:flex-1"
                />
                <SubmitButton variant="outline" className="shrink-0 sm:w-auto">
                  Save
                </SubmitButton>
              </div>
            </form>

            <form
              action={async (fd) => {
                const r = await updateEmail(fd);
                if (r?.error) notify(r.error, "error");
                else notify(r?.success ?? "Email update requested");
              }}
              className="space-y-3 px-6 py-5"
            >
              <div className="space-y-1">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <p className="text-xs text-muted-foreground">Current: {email}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  placeholder="New email address"
                  className="sm:flex-1"
                />
                <SubmitButton variant="outline" className="shrink-0 sm:w-auto">
                  Update
                </SubmitButton>
              </div>
            </form>

            <form
              action={async (fd) => {
                const r = await changePassword(fd);
                if (r?.error) notify(r.error, "error");
                else notify("Password updated");
              }}
              className="space-y-3 px-6 py-5"
            >
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="New password (min. 8 characters)"
                  className="sm:flex-1"
                />
                <SubmitButton variant="outline" className="shrink-0 sm:w-auto">
                  Change
                </SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="border-red-200">
          <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-red-600">Delete account</p>
              <p className="text-sm text-muted-foreground">
                Permanently remove your account and all associated data.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              className="w-full shrink-0 border-red-300 text-red-600 sm:w-auto"
              onClick={() => deleteDialogRef.current?.showModal()}
            >
              Delete account
            </Button>
          </CardContent>
        </Card>
      </div>

      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-account-title"
        className="w-full max-w-md rounded-lg border border-border bg-background p-6 shadow-lg backdrop:bg-black/50"
      >
        <h2 id="delete-account-title" className="text-lg font-semibold">
          Delete your account?
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This permanently removes your account and all associated data. It can&apos;t be undone.
        </p>
        <form action={deleteAccount} className="mt-6 flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => deleteDialogRef.current?.close()}>
            Cancel
          </Button>
          <SubmitButton className="bg-red-600 text-white">Delete account</SubmitButton>
        </form>
      </dialog>
    </>
  );
}
