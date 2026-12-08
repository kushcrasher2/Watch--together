import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { PwaRegister } from "@/components/pwa-register";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { Footer } from "@/components/footer";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Watch Together", template: "%s | Watch Together" },
  description:
    "Browse thousands of films and series, watch instantly, or start a synced party with friends anywhere.",
  applicationName: "Watch Together",
  appleWebApp: { capable: true, title: "Watch Together", statusBarStyle: "black-translucent" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0a0a0d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0a0a0d] text-neutral-100 antialiased"
      >
        <AuthProvider>
          <PwaRegister />
          <Sidebar />
          <div className="md:pl-64">
            <Topbar />
            <main className="min-h-[70vh]">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}