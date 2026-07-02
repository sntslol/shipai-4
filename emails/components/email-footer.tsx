import { Hr, Text } from "@react-email/components";

interface EmailFooterProps {
  appName: string;
}

export function EmailFooter({ appName }: EmailFooterProps) {
  return (
    <>
      <Hr className="border-gray-200 border-solid my-6" />
      <Text className="text-xs text-gray-400 m-0">
        &copy; {new Date().getFullYear()} {appName}. All rights reserved.
      </Text>
    </>
  );
}
