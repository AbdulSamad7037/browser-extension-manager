import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSans  = Noto_Sans({
  subsets: ["latin"],
  weight:["400" , "500","700"]
});

export const metadata: Metadata = {
  title: "Browser Extension Manager",
  description: "Frontend Mentor Challenge",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className={notoSans.className}>
        {children}
        </body>
    </html>
  );
}
