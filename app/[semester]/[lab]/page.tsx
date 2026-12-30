import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Crumbs } from "@/components/site/crumbs";
import { getLab, getSemester, isWritten, labProgress, site } from "@/lib/labs";

export async function generateMetadata({ params }: PageProps<"/[semester]/[lab]">): Promise<Metadata> {
    const { semester, lab } = await params;
    const l = getLab(semester, lab);
    return { title: l?.name, description: l ? `${l.code} ${l.name}: experiments with aim, algorithm, program and output.` : undefined };
}

export default async function LabPage({ params }: PageProps<"/[semester]/[lab]">) {
    const { semester: semSlug, lab: labSlug } = await params;
    const semester = getSemester(semSlug);
    const lab = getLab(semSlug, labSlug);
    if (!semester || !lab) notFound();

    const { written, total } = labProgress(lab);
    const base = `/${semester.slug}/${lab.slug}`;

    return (
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
            <Crumbs items={[{ label: semester.slug.toLowerCase(), href: `/${semester.slug}` }, { label: lab.slug.toLowerCase() }]} />

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{lab.name}</h1>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="outline" className="font-mono">{lab.code}</Badge>
                <Badge variant="secondary" className="font-mono">{lab.language}</Badge>
                {total > 0 && (
                    <span>
                        {written} of {total} experiments written
                    </span>
                )}
            </div>

            {lab.source && (
                <p className="mt-3 text-sm text-muted-foreground">
                    Programs by{" "}
                    <a
                        href={`https://github.com/${lab.source.contributor.github}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-foreground hover:underline"
                    >
                        {lab.source.contributor.name}
                    </a>
                    , from{" "}
                    <a href={lab.source.repo} target="_blank" rel="noreferrer" className="font-mono text-xs text-primary hover:underline">
                        {lab.source.repo.replace("https://github.com/", "")}
                    </a>
                </p>
            )}

            {total > 0 && (
                <div className="mt-4 h-1 max-w-sm overflow-hidden rounded-full bg-muted" aria-hidden>
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(written / total) * 100}%` }} />
                </div>
            )}

            {total === 0 ? (
                <div className="mt-10 max-w-xl rounded-lg border border-dashed p-8">
                    <h2 className="font-semibold">No experiments yet</h2>
                    <p className="mt-2 text-muted-foreground">
                        The experiment list for {lab.name} hasn&apos;t been added. Add the list and programs on GitHub and
                        they&apos;ll appear here.
                    </p>
                    <Button asChild variant="outline" className="mt-5">
                        <a href={site.repo} target="_blank" rel="noreferrer">
                            <FaGithub /> Add experiments
                        </a>
                    </Button>
                </div>
            ) : (
                <ol className="mt-10 divide-y rounded-lg border">
                    {lab.experiments.map((e) => {
                        const done = isWritten(e);
                        return (
                            <li key={e.slug}>
                                <Link
                                    href={`${base}/${e.slug}`}
                                    className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 px-5 py-3.5 transition-colors hover:bg-accent/50"
                                >
                                    <span className="font-mono text-sm text-primary">{e.number}</span>
                                    <span className={done ? "" : "text-muted-foreground"}>{e.title}</span>
                                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <span
                                            className={`size-1.5 rounded-full ${done ? "bg-primary" : "border border-muted-foreground/60"}`}
                                            aria-hidden
                                        />
                                        <span className="hidden sm:inline">{done ? "Written" : "Not written yet"}</span>
                                        <span className="sr-only sm:hidden">{done ? "Written" : "Not written yet"}</span>
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ol>
            )}
        </div>
    );
}
