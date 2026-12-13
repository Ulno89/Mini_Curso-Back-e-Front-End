import { Handlee } from "next/font/google";
import "./globals.css";

const fonte = Handlee({ subsets: ["latin"], weight: "400" });

export const metadata = {
  title: "IFHub",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={fonte.className}>{children}</body>
    </html>
  );
}