"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export type ShellExperiment = { slug: string; number: string; title: string; written: boolean };

/**
 * Wraps every page under a lab. On the lab index it renders children full width;
 * on an experiment page it adds a sticky sidebar whose highlight slides to the
 * current experiment, so moving through the list shows where you are.
 */
export function LabShell({
    base,
    labName,
    experiments,
    children,
}: {
    base: string;
    labName: string;
    experiments: ShellExperiment[];
    children: React.ReactNode;
}) {
    const current = useSelectedLayoutSegment();
    if (!current) return <>{children}</>;

    return (
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
            <aside className="hidden lg:block">
                <nav
                    aria-label={`${labName} experiments`}
                    className="sticky top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto py-10 pr-2"
                >
                    <Link href={base} className="mb-3 block text-sm font-semibold hover:text-primary">
                        {labName}
                    </Link>
                    <ul className="space-y-0.5 border-l">
                        {experiments.map((e) => {
                            const active = e.slug === current;
                            return (
                                <li key={e.slug} className="relative">
                                    {active && (
                                        <motion.span
                                            layoutId="exp-active"
                                            className="absolute inset-y-0 -left-px w-0.5 bg-primary"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                                        />
                                    )}
                                    <Link
                                        href={`${base}/${e.slug}`}
                                        aria-current={active ? "page" : undefined}
                                        className={cn(
                                            "flex gap-2 py-1.5 pl-4 text-sm transition-colors",
                                            active
                                                ? "font-medium text-foreground"
                                                : "text-muted-foreground hover:text-foreground",
                                        )}
                                    >
                                        <span className="w-7 shrink-0 font-mono text-xs leading-5 text-muted-foreground">
                                            {e.number}
                                        </span>
                                        <span className="leading-5">{e.title}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </aside>
            <div className="min-w-0">{children}</div>
        </div>
    );
}
