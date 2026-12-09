import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const lineSeed = localFont({
  src: [
    {
      path: "../fonts/LINESeedSansTH_A_Rg.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/LINESeedSansTH_A_Bd.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-line-seed",
});

export const metadata: Metadata = {
  title: {
    default: "WingaFresh Legal and Support",
    template: "%s · WingaFresh",
  },
  description:
    "Official legal and support information for WingaFresh users.",
  applicationName: "WingaFresh",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lineSeed.variable} h-full antialiased`}>
      <body className={`${lineSeed.className} flex min-h-full flex-col bg-canvas text-foreground`}>
        {children}
      </body>
    </html>
  );
}
