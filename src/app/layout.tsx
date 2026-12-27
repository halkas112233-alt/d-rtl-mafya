import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DÖRTLÜ MAFYA",
  description: "4 kişilik kapalı arkadaş kulübü oyun ve rekabet platformu.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0E14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body className="min-h-screen overflow-x-hidden bg-[#0B0E14] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
