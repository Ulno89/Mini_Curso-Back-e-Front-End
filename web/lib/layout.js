import { Handlee } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const fonte = Handlee({ subsets: ["latin"], weight: "400" });

export const metadata = { title: "IFHub" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={fonte.className}>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}