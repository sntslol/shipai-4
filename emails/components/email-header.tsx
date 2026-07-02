import { Img, Text } from "@react-email/components";

interface EmailHeaderProps {
  appName: string;
}

const baseURL =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_APP_URL ?? ""
    : "";

export function EmailHeader({ appName }: EmailHeaderProps) {
  return (
    <>
      <Img
        src={`${baseURL}/static/logo.png`}
        alt={appName}
        width="40"
        height="40"
      />
      <Text className="text-xl font-bold text-gray-900 mt-4 mb-0">
        {appName}
      </Text>
    </>
  );
}
