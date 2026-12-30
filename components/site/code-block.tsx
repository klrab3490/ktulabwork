import { codeToHtml } from "shiki";
import { ExternalLink, Wrench } from "lucide-react";
import { CopyButton } from "@/components/site/copy-button";

async function highlight(source: string, lang: string) {
    const themes = { light: "github-light", dark: "github-dark-dimmed" } as const;
    try {
        return await codeToHtml(source, { lang, themes, defaultColor: "light" });
    } catch {
        // Unknown language id: fall back to plain text rather than failing the build.
        return await codeToHtml(source, { lang: "text", themes, defaultColor: "light" });
    }
}

export async function CodeBlock({
    filename,
    lang,
    source,
    sourceUrl,
    fixNote,
    written,
}: {
    filename: string;
    lang: string;
    source: string;
    /** Link to the original file, e.g. on GitHub */
    sourceUrl?: string;
    /** Set when this copy was corrected from the original */
    fixNote?: string;
    /** The file was written for this site; fixNote then describes it */
    written?: boolean;
}) {
    const code = source.trimEnd();
    const html = await highlight(code, lang);
    const lines = code.split("\n").length;

    return (
        <figure className="overflow-hidden rounded-lg border bg-card">
            <figcaption className="flex items-center justify-between gap-3 border-b py-1.5 pr-1.5 pl-4">
                <span className="min-w-0 truncate font-mono text-xs" title={filename}>
                    {filename}
                    <span className="ml-2 text-muted-foreground">{lines} lines</span>
                </span>
                <span className="flex shrink-0 items-center">
                    {sourceUrl && !written && (
                        <a
                            href={sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                            <ExternalLink className="size-3.5" />
                            <span className="hidden sm:inline">{fixNote ? "Original (unfixed)" : "Original"}</span>
                        </a>
                    )}
                    <CopyButton text={code} />
                </span>
            </figcaption>
            {fixNote && (
                <p className="flex gap-2 border-b bg-highlight/10 px-4 py-2 text-xs leading-relaxed">
                    <Wrench className="mt-0.5 size-3.5 shrink-0 text-highlight" aria-hidden />
                    <span>
                        <span className="font-medium">{written ? "Written for this site:" : "Fixed in this copy:"}</span>{" "}
                        {fixNote}
                    </span>
                </p>
            )}
            <div
                className="max-h-[70vh] overflow-auto p-4 font-mono text-[13px] leading-6 [&_pre]:outline-none"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </figure>
    );
}
