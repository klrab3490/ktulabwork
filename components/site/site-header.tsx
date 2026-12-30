"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ModeToggle } from "@/components/mode-toggle";
import { Logo } from "@/components/site/logo";
import { SearchTrigger } from "@/components/site/search";
import { cn } from "@/lib/utils";

export type NavSemester = {
    slug: string;
    number: number;
    labs: { slug: string; name: string }[];
};

export function SiteHeader({ semesters, repo }: { semesters: NavSemester[]; repo: string }) {
    const pathname = usePathname();
    const active = pathname.split("/")[1];
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
                <Link href="/" className="transition-opacity hover:opacity-85">
                    <Logo />
                </Link>

                <nav aria-label="Semesters" className="ml-4 hidden items-center md:flex">
                    {semesters.map((s) => {
                        const isActive = active === s.slug;
                        return (
                            <Link
                                key={s.slug}
                                href={`/${s.slug}`}
                                aria-current={isActive ? "page" : undefined}
                                className={cn(
                                    "relative rounded-md px-2.5 py-1.5 font-mono text-sm transition-colors",
                                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                                )}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="absolute inset-0 -z-10 rounded-md bg-accent"
                                        transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                                    />
                                )}
                                {s.slug}
                            </Link>
                        );
                    })}
                </nav>

                <div className="ml-auto flex items-center gap-1.5">
                    <SearchTrigger />
                    <Button variant="ghost" size="icon" asChild className="hidden sm:inline-flex">
                        <a href={repo} target="_blank" rel="noreferrer" aria-label="Source on GitHub">
                            <FaGithub />
                        </a>
                    </Button>
                    <ModeToggle />

                    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                                <Menu />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto">
                            <SheetHeader>
                                <SheetTitle>
                                    <Logo />
                                </SheetTitle>
                            </SheetHeader>
                            <nav aria-label="All labs" className="space-y-6 px-4 pb-8">
                                {semesters.map((s) => (
                                    <div key={s.slug}>
                                        <Link
                                            href={`/${s.slug}`}
                                            onClick={() => setMenuOpen(false)}
                                            className={cn(
                                                "block text-base font-semibold",
                                                active === s.slug && "text-primary",
                                            )}
                                        >
                                            Semester {s.number}
                                        </Link>
                                        {s.labs.length > 0 ? (
                                            <ul className="mt-2 space-y-1 border-l pl-3">
                                                {s.labs.map((l) => (
                                                    <li key={l.slug}>
                                                        <Link
                                                            href={`/${s.slug}/${l.slug}`}
                                                            onClick={() => setMenuOpen(false)}
                                                            className="block py-1 text-sm text-muted-foreground hover:text-foreground"
                                                        >
                                                            {l.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="mt-1 text-sm text-muted-foreground">No labs added yet</p>
                                        )}
                                    </div>
                                ))}
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
