import type { Metadata } from "next";
import { StoreProvider } from "@/components/store/StoreProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LOWKEY — Skincare, made simple",
    template: "%s | LOWKEY",
  },
  description:
    "Face washes, serums and daily care, chosen to fit your routine. Find your feel-good skincare essentials at LOWKEY.",
  openGraph: {
    title: "LOWKEY — Skincare, made simple",
    description:
      "Face washes, serums and daily care, chosen to fit your routine. Find your feel-good skincare essentials at LOWKEY.",
    siteName: "LOWKEY",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "LOWKEY — Skincare, made simple",
    description:
      "Face washes, serums and daily care, chosen to fit your routine. Find your feel-good skincare essentials at LOWKEY.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
