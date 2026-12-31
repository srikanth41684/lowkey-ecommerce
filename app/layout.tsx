import type { Metadata } from "next";
import { StoreProvider } from "@/components/store/StoreProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOWKEY — Skincare, made simple",
  description:
    "Face washes, serums and daily care, chosen to fit your routine. Find your feel-good skincare essentials at LOWKEY.",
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
