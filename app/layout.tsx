import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import "./orbite.css";
import "./monde.css";
import { Navbar } from "@/components/layout/navbar";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeProvider } from "@/components/providers/theme-provider";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Josué K. | Développeur fullstack à Ottawa",
  description: "Portfolio de Josué K., développeur fullstack et étudiant en programmation à La Cité, à Ottawa : applications web et outils en Python.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={montserrat.variable}
      suppressHydrationWarning
    >
      <body className="min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SkipLink />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
