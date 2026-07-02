import { Text, Section } from "@react-email/components";
import { EmailLayout } from "./components/email-layout";
import { EmailHeader } from "./components/email-header";
import { EmailFooter } from "./components/email-footer";

interface OtpEmailProps {
  otp: string;
  appName: string;
}

export function OtpEmail({ otp, appName }: OtpEmailProps) {
  return (
    <EmailLayout preview={`Your verification code is ${otp}`}>
      <EmailHeader appName={appName} />
      <Text className="text-base text-gray-700">
        Use the following code to verify your email address:
      </Text>
      <Section className="bg-gray-50 rounded-lg py-4 px-6 text-center my-4">
        <Text className="text-3xl font-mono font-bold tracking-widest text-gray-900 m-0">
          {otp}
        </Text>
      </Section>
      <Text className="text-sm text-gray-500">
        This code expires in 5 minutes. If you didn&apos;t request this, you can safely
        ignore this email.
      </Text>
      <EmailFooter appName={appName} />
    </EmailLayout>
  );
}

OtpEmail.PreviewProps = {
  otp: "123456",
  appName: "MyApp",
} satisfies OtpEmailProps;

export default OtpEmail;
