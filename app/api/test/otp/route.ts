// Test-only endpoint — exposes the last OTP for E2E testing.
// Protected by THREE layers:
// 1. Only available when NODE_ENV is "development" or "test"
// 2. Requires a secret token in the x-test-secret header
// 3. The bootstrap script deletes this file in production templates

import { NextResponse } from "next/server";
import { getLastOtp } from "@/lib/auth/otp-store";

const TEST_SECRET = process.env.E2E_TEST_SECRET ?? "e2e-local-dev-secret";

export async function GET(req: Request) {
  // Layer 1: Environment check
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NODE_ENV !== "test"
  ) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Layer 2: Secret token check
  const secret = req.headers.get("x-test-secret");
  if (secret !== TEST_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json(
      { error: "email query param required" },
      { status: 400 }
    );
  }

  const otp = getLastOtp(email);

  if (!otp) {
    return NextResponse.json({ error: "No OTP found" }, { status: 404 });
  }

  return NextResponse.json({ otp });
}
