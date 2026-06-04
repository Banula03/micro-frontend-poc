import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";
import GlobalMessageBridge from "@/components/GlobalMessageBridge";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MFE Dashboard | Core Shell",
  description: "Next.js Micro-Frontend Dashboard Architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <GlobalMessageBridge />
          {children}
        </UserProvider>
      </body>
    </html>
  );
}
