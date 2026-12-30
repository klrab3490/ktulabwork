"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { FileCode2, FlaskConical, Layers, Search } from "lucide-react";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";
import type { SearchEntry } from "@/lib/labs";

const SearchContext = React.createContext<{ open: () => void } | null>(null);

export function SearchProvider({ index, children }: { index: SearchEntry[]; children: React.ReactNode }) {
    const [isOpen, setIsOpen] = React.useState(false);
    const router = useRouter();

    React.useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, [contenteditable]");
            if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
                e.preventDefault();
                setIsOpen((o) => !o);
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    const groups = React.useMemo(() => {
        const map = new Map<string, SearchEntry[]>();
        for (const entry of index) map.set(entry.group, [...(map.get(entry.group) ?? []), entry]);
        return [...map.entries()];
    }, [index]);

    const go = (href: string) => {
        setIsOpen(false);
        router.push(href);
    };

    const ctx = React.useMemo(() => ({ open: () => setIsOpen(true) }), []);

    return (
        <SearchContext.Provider value={ctx}>
            {children}
            <CommandDialog
                open={isOpen}
                onOpenChange={setIsOpen}
                title="Search labs"
                description="Find a semester, lab or experiment"
                showCloseButton={false}
            >
                <CommandInput placeholder="Search experiments, e.g. stack, merge sort, TCP" />
                <CommandList className="max-h-[min(60vh,28rem)]">
                    <CommandEmpty>No experiment matches that. Try a shorter word.</CommandEmpty>
                    {groups.map(([group, entries]) => (
                        <CommandGroup key={group} heading={group}>
                            {entries.map((entry) => {
                                const Icon =
                                    entry.group === "Semesters" ? Layers : entry.group === "Labs" ? FlaskConical : FileCode2;
                                return (
                                    <CommandItem
                                        key={entry.href}
                                        value={`${entry.title} ${entry.group} ${entry.meta ?? ""}`}
                                        onSelect={() => go(entry.href)}
                                    >
                                        <Icon className="text-muted-foreground" />
                                        <span className="truncate">{entry.title}</span>
                                        {entry.meta && (
                                            <span className="ml-auto font-mono text-xs text-muted-foreground">{entry.meta}</span>
                                        )}
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    ))}
                </CommandList>
            </CommandDialog>
        </SearchContext.Provider>
    );
}

export function useSearch() {
    const ctx = React.useContext(SearchContext);
    if (!ctx) throw new Error("useSearch must be used inside <SearchProvider>");
    return ctx;
}

const noopSubscribe = () => () => {};

/** Compact header trigger, or a large field-like trigger for the hero. */
export function SearchTrigger({ size = "sm", className }: { size?: "sm" | "lg"; className?: string }) {
    const { open } = useSearch();
    const mod = React.useSyncExternalStore(
        noopSubscribe,
        () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"),
        () => "Ctrl",
    );

    return (
        <button
            type="button"
            onClick={open}
            className={cn(
                "group flex items-center gap-2 rounded-md border bg-card/60 text-left text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground",
                size === "sm" ? "h-9 w-9 justify-center sm:w-56 sm:justify-start sm:px-3" : "h-14 w-full max-w-xl px-4 text-base shadow-sm",
                className,
            )}
        >
            <Search className={size === "sm" ? "size-4" : "size-5"} />
            <span className={cn("flex-1", size === "sm" && "hidden text-sm sm:inline")}>
                {size === "sm" ? "Search" : "Search for an experiment"}
            </span>
            <Kbd className={cn("hidden sm:inline-flex", size === "sm" && "lg:inline-flex")}>{mod} K</Kbd>
        </button>
    );
}
