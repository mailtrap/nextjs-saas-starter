import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sign up" };

/** Sets the page title for this client-rendered route. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
