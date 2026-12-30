"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

export type TreeRow = {
    href: string;
    /** Box-drawing prefix, e.g. "├── " or "│   └── " */
    prefix: string;
    label: string;
    meta?: string;
    dim?: boolean;
};

const COMMAND = "tree ktu-lab-work";

/**
 * The home page's one orchestrated moment: a shell types `tree`, then the
 * semester/lab tree prints line by line. Every line is a real link.
 */
export function SemesterTree({ rows }: { rows: TreeRow[] }) {
    const reduce = useReducedMotion();
    const typeDuration = reduce ? 0 : 0.03 * COMMAND.length;

    const list: Variants = {
        hidden: {},
        show: { transition: { delayChildren: typeDuration + 0.15, staggerChildren: reduce ? 0 : 0.045 } },
    };
    const line: Variants = {
        hidden: { opacity: 0, x: reduce ? 0 : -6 },
        show: { opacity: 1, x: 0, transition: { duration: 0.2 } },
    };

    return (
        <div className="overflow-hidden rounded-xl border bg-card shadow-[0_1px_0_0_var(--border),0_24px_48px_-24px_color-mix(in_oklab,var(--primary)_25%,transparent)]">
            <div className="flex items-center justify-between border-b px-4 py-2.5">
                <span className="font-mono text-xs text-muted-foreground">zsh</span>
                <span className="font-mono text-xs text-muted-foreground">click any line to open it</span>
            </div>
            <div className="overflow-x-auto p-4 font-mono text-[13px] leading-7 sm:p-5 sm:text-sm">
                <p aria-label={`$ ${COMMAND}`}>
                    <span className="text-primary">$</span>{" "}
                    <span aria-hidden>
                        {COMMAND.split("").map((ch, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: reduce ? 1 : 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.03, duration: 0 }}
                            >
                                {ch}
                            </motion.span>
                        ))}
                    </span>
                </p>
                <motion.ul variants={list} initial="hidden" animate="show" className="whitespace-pre">
                    <motion.li variants={line} className="text-muted-foreground">
                        ktu-lab-work/
                    </motion.li>
                    {rows.map((row) => (
                        <motion.li key={row.href} variants={line}>
                            <span className="text-muted-foreground/60 select-none">{row.prefix}</span>
                            <Link
                                href={row.href}
                                className={
                                    row.dim
                                        ? "text-muted-foreground hover:text-foreground"
                                        : "text-foreground decoration-primary underline-offset-4 hover:text-primary hover:underline"
                                }
                            >
                                {row.label}
                            </Link>
                            {row.meta && <span className="text-muted-foreground">{"  "}{row.meta}</span>}
                        </motion.li>
                    ))}
                    <motion.li variants={line} aria-hidden className="mt-1">
                        <span className="text-primary">$</span>{" "}
                        <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-highlight motion-reduce:animate-none" />
                    </motion.li>
                </motion.ul>
            </div>
        </div>
    );
}
