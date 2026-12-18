import type { Metadata } from "next";
import AutomationNotice from '@/components/AutomationNotice';
import "../styles/main.scss";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "VIBE CODER",
  description: "VIBE CODER - Smart Enquiry & Demo Scheduling System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}<AutomationNotice /></AuthProvider>
      </body>
    </html>
  );
}
