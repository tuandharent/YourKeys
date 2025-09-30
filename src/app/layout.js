import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "../components/auth/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "YourKeys - Professional API Key Management",
  description: "Secure and efficient API key management platform for developers and teams",
  keywords: "API key management, security, encryption, developer tools, key vault",
  authors: [{ name: "YourKeys Team" }],
  openGraph: {
    title: "YourKeys - Professional API Key Management",
    description: "Secure and efficient API key management platform for developers and teams",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}