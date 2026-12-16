import { afterEach, describe, expect, it, vi } from "vitest";
import { getAppUrl } from "./utils";

describe("getAppUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses NEXT_PUBLIC_APP_URL without a trailing slash", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://app.example.com/");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "starter.vercel.app");
    expect(getAppUrl()).toBe("https://app.example.com");
  });

  it("falls back to the Vercel production domain", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "starter.vercel.app");
    expect(getAppUrl()).toBe("https://starter.vercel.app");
  });

  it("falls back to the local default", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(getAppUrl()).toBe("http://127.0.0.1:3000");
  });
});
