// In-memory OTP store for development/test E2E testing.
// NOT for production use — OTPs are stored in Better Auth's verification table.

const otpStore = new Map<string, string>();

export function storeOtp(email: string, otp: string) {
  otpStore.set(email, otp);
}

export function getLastOtp(email: string): string | undefined {
  return otpStore.get(email);
}
