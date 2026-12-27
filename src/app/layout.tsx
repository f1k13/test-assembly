import type { Metadata } from "next";
import { Manrope, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { AssemblyLogo } from "@/widgets/assembly/ui/assembly-logo";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Assembly — итоги встреч",
  description: "Превращайте расшифровки встреч в резюме и задачи.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-(--assembly-bg) text-(--assembly-fg)">
        <header className="flex h-[65px] items-center border-b border-(--assembly-edge) bg-(--assembly-bar) sm:h-[72px]">
          <div className="mx-auto flex w-full max-w-[1450px] items-center justify-between gap-[18px] px-[15px] sm:px-6 lg:px-[46px]">
            <div className="flex items-center gap-3 font-display text-[23px] font-bold leading-none tracking-[-1.6px] sm:text-2xl">
              <AssemblyLogo />
              assembly
            </div>
            <span className="hidden border-r border-(--assembly-edge) pr-2.5 font-mono text-[11px] tracking-wide text-(--assembly-dim) sm:inline">
              AI ИНСТРУМЕНТ
            </span>
          </div>
        </header>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
