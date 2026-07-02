import { Resend } from "resend";
import { env } from "@/lib/utils/env";

let _resend: Resend | undefined;

export function getResend() {
  if (!_resend) {
    _resend = new Resend(env.RESEND_API_KEY);
  }
  return _resend;
}

export const resend = new Proxy({} as Resend, {
  get(_, prop) {
    return (getResend() as unknown as Record<string | symbol, unknown>)[prop];
  },
});

export function getEmailFrom() {
  return env.RESEND_FROM_EMAIL;
}
