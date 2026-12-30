import { cn } from "@/lib/utils";

/**
 * Brand mark combining a lab record margin rule with a terminal prompt (`>_`).
 */
export function LogoMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={cn("size-6 shrink-0", className)}
        >
            <rect
                x="2.5"
                y="2.5"
                width="19"
                height="19"
                rx="4.5"
                className="fill-primary/10 stroke-primary"
                strokeWidth="1.75"
            />
            <line
                x1="6.5"
                y1="3.5"
                x2="6.5"
                y2="20.5"
                className="stroke-primary/30"
                strokeWidth="1.25"
            />
            <path
                d="M9.5 9.25L12.75 12L9.5 14.75"
                className="stroke-foreground"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <line
                x1="14"
                y1="15"
                x2="17"
                y2="15"
                className="stroke-highlight"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

/**
 * Full header/drawer brand lockup: mark + monospace path wordmark.
 */
export function Logo({ className }: { className?: string }) {
    return (
        <span className={cn("inline-flex items-center gap-2.5", className)}>
            <LogoMark />
            <span className="font-mono text-sm font-medium tracking-tight">
                <span className="text-muted-foreground">~/</span>ktu-lab-work
            </span>
        </span>
    );
}
