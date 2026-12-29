import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/caveat";
import "@fontsource-variable/shantell-sans";
import "./globals.css";
import "./edition.css";
import { profile } from "../content";

export const metadata: Metadata = {
  title: profile.name + " — Software & Security",
  description: profile.intro,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
