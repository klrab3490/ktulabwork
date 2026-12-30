import "./globals.css";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SearchProvider } from "@/components/site/search";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { buildSearchIndex, semesters, site } from "@/lib/labs";

const plexSans = IBM_Plex_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-plex-sans",
});
const plexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500"],
    variable: "--font-plex-mono",
});

export const metadata: Metadata = {
    title: { default: site.name, template: `%s | ${site.name}` },
    description: "Lab programs for KTU CSE students, organised by semester: aim, algorithm, program and output for each experiment.",
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#f6f7fa" },
        { media: "(prefers-color-scheme: dark)", color: "#0d1422" },
    ],
};

const navSemesters = semesters.map((s) => ({
    slug: s.slug,
    number: s.number,
    labs: s.labs.map((l) => ({ slug: l.slug, name: l.name })),
}));

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${plexSans.variable} ${plexMono.variable} flex min-h-dvh flex-col`}>
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
                    <TooltipProvider delayDuration={200}>
                        <SearchProvider index={buildSearchIndex()}>
                            <a
                                href="#main"
                                className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
                            >
                                Skip to content
                            </a>
                            <SiteHeader semesters={navSemesters} repo={site.repo} />
                            <main id="main" className="flex-1">
                                {children}
                            </main>
                            <SiteFooter />
                        </SearchProvider>
                    </TooltipProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
