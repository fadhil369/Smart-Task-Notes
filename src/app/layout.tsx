import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ProjectProvider } from "@/context/ProjectContext";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Smart Task Notes",
  description: "A premium modern productivity app",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Task Notes",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ProjectProvider>
            <ServiceWorkerRegister />
            <header className="w-full border-b border-muted/10 py-3 bg-transparent">
              <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center gap-4">
                <a href="/" className="inline-flex items-center gap-3">
                  <img
                    src="/icons/icon-192x192.png"
                    alt="Smart Task Notes"
                    className="w-10 h-10 rounded-md object-cover"
                  />
                  <span className="font-semibold hidden sm:inline">Smart Task Notes</span>
                </a>
              </div>
            </header>

            {children}
          </ProjectProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
