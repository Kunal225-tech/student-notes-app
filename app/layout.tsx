import type { Metadata } from "next";
import "./globals.css";
import Provider from "@/components/SessionProvider";

export const metadata: Metadata = {
  title: "Student Notes App",
  description: "Notes app built with Next.js 16",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Provider>
          {children}
        </Provider>
      </body>
    </html>
  );
}