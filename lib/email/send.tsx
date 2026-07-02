import { resend, getEmailFrom } from "./index";
import { render } from "@react-email/components";
import { OtpEmail } from "@/emails/otp";
import { WelcomeEmail } from "@/emails/welcome";
import { APP_CONFIG } from "@/data/constants/config";

export async function sendOtpEmail({
  to,
  otp,
  type,
}: {
  to: string;
  otp: string;
  type: string;
}) {
  const html = await render(<OtpEmail otp={otp} appName={APP_CONFIG.name} />);

  return resend.emails.send(
    {
      from: `${APP_CONFIG.name} <${getEmailFrom()}>`,
      to: [to],
      subject: `Your ${APP_CONFIG.name} verification code: ${otp}`,
      html,
    },
    { idempotencyKey: `otp-${type}/${to}/${otp}` }
  );
}

export async function sendWelcomeEmail({
  to,
  name,
}: {
  to: string;
  name: string;
}) {
  const html = await render(
    <WelcomeEmail name={name} appName={APP_CONFIG.name} />
  );

  return resend.emails.send(
    {
      from: `${APP_CONFIG.name} <${getEmailFrom()}>`,
      to: [to],
      subject: `Welcome to ${APP_CONFIG.name}!`,
      html,
    },
    { idempotencyKey: `welcome-email/${to}` }
  );
}
