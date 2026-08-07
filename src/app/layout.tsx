import "./globals.css";
import { Toaster } from "sonner";
import { Providers } from "@/components/providers";

export const metadata = {
  title: "Cutella CMS",
  description: "Admin Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Providers>
          {children}
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  );
}