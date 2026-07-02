import { sleep } from "workflow";
import { sendWelcomeEmail } from "./steps/send-welcome-email";

export async function welcomeWorkflow(email: string, name: string) {
  "use workflow";

  await sendWelcomeEmail(email, name);
  await sleep("3 days");
  console.log(`Follow-up for ${name}`);

  return { onboarded: true };
}
