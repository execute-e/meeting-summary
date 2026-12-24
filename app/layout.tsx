import { SITE_DESCRIPTION, SITE_NAME } from "@/src/shared/const/site";
import type { Metadata } from "next";
import { Geologica, Golos_Text } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  variable: "--font-golos",
});

const geologica = Geologica({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geologica",
});

export const metadata: Metadata = {
  title: `${SITE_NAME}: резюме и задачи встречи`,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${golos.variable} ${geologica.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
