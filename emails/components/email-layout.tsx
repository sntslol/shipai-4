import {
  Html,
  Head,
  Body,
  Container,
  Tailwind,
  pixelBasedPreset,
} from "@react-email/components";

interface EmailLayoutProps {
  children: React.ReactNode;
  preview?: string;
}

export function EmailLayout({ children, preview }: EmailLayoutProps) {
  return (
    <Html lang="en">
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
          theme: {
            extend: {
              colors: {
                brand: "#18181b", // ⚡ Match your app's primary color
              },
            },
          },
        }}
      >
        <Head />
        {preview && (
          <span style={{ display: "none", maxHeight: 0, overflow: "hidden" }}>
            {preview}
          </span>
        )}
        <Body className="bg-gray-100 font-sans py-10">
          <Container className="bg-white rounded-lg mx-auto p-8 max-w-xl">
            {children}
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
