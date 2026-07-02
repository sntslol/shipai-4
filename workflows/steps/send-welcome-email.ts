import { sendWelcomeEmail as sendEmail } from "@/lib/email/send";

export async function sendWelcomeEmail(email: string, name: string) {
  "use step";

  const result = await sendEmail({ to: email, name });

  if (result.error) {
    throw new Error(`Failed to send welcome email: ${result.error.message}`);
  }

  return { sent: true, to: email, id: result.data?.id };
}
