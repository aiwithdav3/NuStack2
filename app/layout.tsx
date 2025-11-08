import "./../src/styles/globals.css";
import type { ReactNode } from "react";
import Providers from "@/components/providers";
import SiteNavbar from "@/components/site-navbar";
import SocialBar from "@/components/social-bar";
import SiteFooter from "@/components/site-footer";

export const metadata = {
  title: "HARDCADE",
  description: "Elite AI stack for visuals and audio"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-neutral-100">
        <Providers>
          <SiteNavbar />
          <SocialBar />
          <main className="mx-auto max-w-6xl p-6">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
