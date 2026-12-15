export const metadata = {
  title: "API de prática",
  description: "Esqueletos para completar a lógica da API do minicurso",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
