import path from "node:path";
import type { Fix } from "@/lib/records/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/site/code-block";
import type { LoadedProgram } from "@/lib/content";

/** Longest shared folder prefix, so tabs can show "server.c" instead of the full path. */
function commonDir(paths: string[]) {
    const parts = paths.map((p) => path.posix.dirname(p).split("/"));
    const first = parts[0];
    let i = 0;
    while (i < first.length && first[i] !== "." && parts.every((p) => p[i] === first[i])) i++;
    return i ? first.slice(0, i).join("/") + "/" : "";
}

/**
 * One program renders as a single code block. Several (client and server,
 * the seven logic gates, an input file) become tabs so the page stays short.
 */
export function ProgramSet({
    programs,
    urlFor,
    fixes = {},
}: {
    programs: LoadedProgram[];
    urlFor?: (file: string) => string;
    /** file path -> fix note */
    fixes?: Record<string, Fix>;
}) {
    if (programs.length === 1) {
        const p = programs[0];
        return <CodeBlock {...p} sourceUrl={urlFor?.(p.filename)} fixNote={fixes[p.filename]?.note} written={fixes[p.filename]?.written} />;
    }

    const prefix = commonDir(programs.map((p) => p.filename));

    return (
        <Tabs defaultValue={programs[0].filename} className="gap-3">
            <div>
                <TabsList className="h-auto w-full flex-wrap group-data-[orientation=horizontal]/tabs:h-auto justify-start gap-1 bg-transparent p-0">
                    {programs.map((p) => (
                        <TabsTrigger
                            key={p.filename}
                            value={p.filename}
                            className="h-8 flex-none rounded-md border border-transparent px-3 font-mono text-xs text-muted-foreground data-[state=active]:border-border data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-none"
                        >
                            {p.filename.slice(prefix.length)}
                            {fixes[p.filename] && <span className="ml-1.5 size-1.5 rounded-full bg-highlight" aria-label={fixes[p.filename].written ? "written for this site" : "fixed"} />}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </div>
            {programs.map((p) => (
                <TabsContent key={p.filename} value={p.filename}>
                    <CodeBlock {...p} sourceUrl={urlFor?.(p.filename)} fixNote={fixes[p.filename]?.note} written={fixes[p.filename]?.written} />
                </TabsContent>
            ))}
        </Tabs>
    );
}
