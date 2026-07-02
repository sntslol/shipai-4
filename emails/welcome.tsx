import { Text, Button } from "@react-email/components";
import { EmailLayout } from "./components/email-layout";
import { EmailHeader } from "./components/email-header";
import { EmailFooter } from "./components/email-footer";

interface WelcomeEmailProps {
  name: string;
  appName: string;
}

export function WelcomeEmail({ name, appName }: WelcomeEmailProps) {
  return (
    <EmailLayout preview={`Welcome to ${appName}!`}>
      <EmailHeader appName={appName} />
      <Text className="text-base text-gray-700">Hi {name},</Text>
      <Text className="text-base text-gray-700">
        Welcome to {appName}! Your account is ready to go.
      </Text>
      <Button
        href="__APP_URL__"
        className="bg-brand text-white px-6 py-3 rounded-lg text-sm font-semibold no-underline text-center box-border"
      >
        Go to Dashboard
      </Button>
      <EmailFooter appName={appName} />
    </EmailLayout>
  );
}

WelcomeEmail.PreviewProps = {
  name: "John",
  appName: "MyApp",
} satisfies WelcomeEmailProps;

export default WelcomeEmail;
