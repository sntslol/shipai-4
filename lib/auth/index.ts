import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { emailOTP } from "better-auth/plugins/email-otp";
import { db } from "@/lib/db";
import * as schema from "@/data/schemas";
import { sendOtpEmail } from "@/lib/email/send";
import { storeOtp } from "@/lib/auth/otp-store";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      ...schema,
      user: schema.users,
      session: schema.sessions,
      account: schema.accounts,
      verification: schema.verifications,
    },
  }),
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        if (process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test") {
          console.log(`\n🔑 [${type}] OTP for ${email}: ${otp}\n`);
          storeOtp(email, otp);
        }
        try {
          await sendOtpEmail({ to: email, otp, type });
        } catch (err) {
          // In development, Resend may not be configured — OTP is already logged above
          if (process.env.NODE_ENV === "development") {
            console.warn("⚠️  Resend send failed (expected in dev without API key):", (err as Error).message);
          } else {
            throw err;
          }
        }
      },
      otpLength: 6,       // ⚡ Replaced by bootstrap (config.auth.otp.length)
      expiresIn: 300,      // ⚡ Replaced by bootstrap (config.auth.otp.expiresIn)
    }),
  ],
});
