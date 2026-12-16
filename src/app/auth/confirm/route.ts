import { NextResponse } from "next/server";
import { ensureProfile } from "@/actions/auth";
import { createClient } from "@/lib/supabase/server";
import { getAppUrl, safeRedirect } from "@/lib/utils";

/** Reduces an absolute redirect URL to its path so users always land on the app's own URL. */
function toPath(redirect: string | null): string | null {
  if (!redirect) return null;
  try {
    const url = new URL(redirect);
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return redirect;
  }
}

/** Verifies magic-link and recovery OTP tokens and redirects to the app. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = getAppUrl();
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const redirect = searchParams.get("redirect");
  const fallback =
    type === "email_change"
      ? "/settings?emailChanged=1"
      : type === "recovery"
        ? "/reset-password"
        : "/dashboard";

  const destination = `${origin}${safeRedirect(toPath(redirect), fallback)}`;

  if (token_hash && type) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.verifyOtp({
      token_hash,
      type: type as "magiclink" | "recovery" | "email" | "email_change",
    });

    if (!error && data.user?.id) {
      await ensureProfile(data.user.id, data.user.email ?? "");
      return NextResponse.redirect(destination);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
