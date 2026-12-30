import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, PenLine } from "lucide-react";
import { Crumbs } from "@/components/site/crumbs";
import { CopyButton } from "@/components/site/copy-button";
import { ProgramSet } from "@/components/site/program-set";
import { loadProgram } from "@/lib/content";
import type { Algorithm, AlgorithmPart, Output, OutputKind } from "@/lib/records/types";
import { creditsFor, getExperiment, getLab, getSemester, semesters, site, type Contributor } from "@/lib/labs";

export const dynamicParams = false;

export function generateStaticParams() {
    return semesters.flatMap((s) =>
        s.labs.flatMap((l) => l.experiments.map((e) => ({ semester: s.slug, lab: l.slug, experiment: e.slug }))),
    );
}

type Props = PageProps<"/[semester]/[lab]/[experiment]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { semester, lab, experiment } = await params;
    const found = getExperiment(semester, lab, experiment);
    const l = getLab(semester, lab);
    if (!found || !l) return {};
    return {
        title: `${found.experiment.title} (${l.code} Exp ${found.experiment.number})`,
        description: found.experiment.aim ?? `${l.name}, experiment ${found.experiment.number}: ${found.experiment.title}.`,
    };
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
    return (
        <section id={id} aria-labelledby={`${id}-h`} className="border-t pt-8">
            <h2 id={`${id}-h`} className="text-lg font-semibold tracking-tight">
                <a href={`#${id}`} className="hover:text-primary">
                    {title}
                </a>
            </h2>
            <div className="mt-4">{children}</div>
        </section>
    );
}

function Steps({ steps }: { steps: string[] }) {
    return (
        <ol className="max-w-[68ch] space-y-2">
            {steps.map((step, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] leading-relaxed">
                    <span className="font-mono text-sm leading-relaxed text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                </li>
            ))}
        </ol>
    );
}

function AlgorithmView({ algorithm }: { algorithm: Algorithm }) {
    if (typeof algorithm[0] === "string") return <Steps steps={algorithm as string[]} />;
    return (
        <div className="space-y-8">
            {(algorithm as AlgorithmPart[]).map((part) => (
                <div key={part.title}>
                    <h3 className="mb-3 font-mono text-sm font-medium text-primary">{part.title}</h3>
                    <Steps steps={part.steps} />
                </div>
            ))}
        </div>
    );
}

function Transcript({ title, text, kind }: { title: string; text: string; kind?: OutputKind }) {
    const expected = kind === "expected";
    return (
        <figure className="overflow-hidden rounded-lg border bg-[#0a101b] text-[#d6dce8]">
            <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 py-1.5 pr-1.5 pl-4 font-mono text-xs text-[#8792a8]">
                <span className="min-w-0 truncate">
                    {title}
                    {expected && <span className="ml-2 text-[#f2c14e]">expected, not executed</span>}
                </span>
                <CopyButton text={text} />
            </figcaption>
            <pre className="max-h-[60vh] overflow-auto p-4 font-mono text-[13px] leading-6">{text}</pre>
        </figure>
    );
}

function OutputView({ output, kind }: { output: Output; kind?: OutputKind }) {
    const parts = typeof output === "string" ? [{ title: kind === "expected" ? "expected result" : "sample run", text: output }] : output;
    return (
        <div className="space-y-4">
            {kind === "expected" && (
                <p className="max-w-[68ch] text-sm text-muted-foreground">
                    This program needs hardware or software that can&apos;t be run for this site, so the output below was
                    worked out from the code rather than captured from a run.
                </p>
            )}
            {parts.map((p) => (
                <Transcript key={p.title} title={p.title} text={p.text} kind={kind} />
            ))}
        </div>
    );
}

function MissingSections({ names, editHref }: { names: string[]; editHref: string }) {
    const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed px-4 py-3 text-sm text-muted-foreground">
            <span>
                The {list.toLowerCase()} for this experiment {names.length === 1 ? "hasn't" : "haven't"} been written yet.
            </span>
            <a href={editHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                <PenLine className="size-3.5" /> Add {names.length === 1 ? "it" : "them"} on GitHub
            </a>
        </div>
    );
}

function Contributors({ people, sourceRepo }: { people: Contributor[]; sourceRepo?: string }) {
    if (people.length === 0) return null;
    return (
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
                {people.map((p) =>
                    p.github ? (
                        <Image
                            key={p.name}
                            src={`https://avatars.githubusercontent.com/${p.github}`}
                            alt=""
                            width={28}
                            height={28}
                            className="rounded-full border-2 border-background"
                        />
                    ) : null,
                )}
            </div>
            <span>
                Programs by{" "}
                {people.map((p, i) => (
                    <span key={p.name}>
                        {i > 0 && (i === people.length - 1 ? " and " : ", ")}
                        {p.github ? (
                            <a href={`https://github.com/${p.github}`} className="text-foreground hover:underline">
                                {p.name}
                            </a>
                        ) : (
                            <span className="text-foreground">{p.name}</span>
                        )}
                    </span>
                ))}
                {sourceRepo && (
                    <>
                        {" "}
                        in{" "}
                        <a href={sourceRepo} target="_blank" rel="noreferrer" className="font-mono text-xs hover:text-foreground hover:underline">
                            {sourceRepo.replace("https://github.com/", "")}
                        </a>
                    </>
                )}
            </span>
        </div>
    );
}

export default async function ExperimentPage({ params }: Props) {
    const { semester: semSlug, lab: labSlug, experiment: expSlug } = await params;
    const semester = getSemester(semSlug);
    const lab = getLab(semSlug, labSlug);
    const found = getExperiment(semSlug, labSlug, expSlug);
    if (!semester || !lab || !found) notFound();

    const { experiment: e, prev, next } = found;
    const base = `/${semester.slug}/${lab.slug}`;
    const editHref = `${site.repo}/edit/main/lib/labs.ts`;
    const programs = await Promise.all((e.programs ?? []).map((p) => loadProgram(semester.slug, lab.slug, p)));
    const sourceRepo = lab.source?.repo;
    const missing = [
        !e.aim && "Aim",
        !e.algorithm?.length && "Algorithm",
        programs.length === 0 && "Program",
        !e.output && "Output",
        !e.result && "Result",
    ].filter((x): x is string => Boolean(x));
    const urlFor = sourceRepo
        ? (file: string) => `${sourceRepo}/blob/main/${file.split("/").map(encodeURIComponent).join("/")}`
        : undefined;

    return (
        <article className="max-w-3xl py-10 md:py-14">
            <Crumbs
                items={[
                    { label: semester.slug.toLowerCase(), href: `/${semester.slug}` },
                    { label: lab.slug.toLowerCase(), href: base },
                    { label: e.slug.toLowerCase() },
                ]}
            />

            <header className="mt-6 space-y-4">
                <p className="font-mono text-sm text-primary">
                    {lab.code} / Experiment {e.number}
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{e.title}</h1>
                <Contributors people={creditsFor(lab, e)} sourceRepo={e.contributors ? undefined : sourceRepo} />
            </header>

            <div className="mt-10 space-y-10">
                {missing.length > 0 && (
                    <MissingSections names={missing} editHref={editHref} />
                )}

                {e.aim && (
                    <Section id="aim" title="Aim">
                        <p className="max-w-[68ch] leading-relaxed">{e.aim}</p>
                    </Section>
                )}

                {e.algorithm?.length ? (
                    <Section id="algorithm" title="Algorithm">
                        <AlgorithmView algorithm={e.algorithm} />
                    </Section>
                ) : null}

                {programs.length > 0 && (
                    <Section id="program" title={programs.length > 1 ? `Programs (${programs.length} files)` : "Program"}>
                        <ProgramSet programs={programs} urlFor={urlFor} fixes={Object.fromEntries((e.fixes ?? []).map((f) => [f.file, f.note]))} />
                    </Section>
                )}

                {e.output && (
                    <Section id="output" title="Output">
                        <OutputView output={e.output} kind={e.outputKind} />
                    </Section>
                )}

                {e.result && (
                    <Section id="result" title="Result">
                        <p className="max-w-[68ch] leading-relaxed">{e.result}</p>
                    </Section>
                )}
            </div>

            <nav aria-label="Experiment navigation" className="mt-14 grid gap-3 border-t pt-8 sm:grid-cols-2">
                {prev ? (
                    <Link href={`${base}/${prev.slug}`} className="group rounded-lg border p-4 transition-colors hover:border-primary/50">
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous
                        </span>
                        <span className="mt-1 block font-medium">
                            <span className="mr-2 font-mono text-sm text-primary">{prev.number}</span>
                            {prev.title}
                        </span>
                    </Link>
                ) : (
                    <Link href={base} className="group rounded-lg border p-4 transition-colors hover:border-primary/50">
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <ArrowLeft className="size-3.5" /> Back to
                        </span>
                        <span className="mt-1 block font-medium">All {lab.name} experiments</span>
                    </Link>
                )}
                {next && (
                    <Link
                        href={`${base}/${next.slug}`}
                        className="group rounded-lg border p-4 text-right transition-colors hover:border-primary/50 sm:col-start-2"
                    >
                        <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                            Next <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                        <span className="mt-1 block font-medium">
                            <span className="mr-2 font-mono text-sm text-primary">{next.number}</span>
                            {next.title}
                        </span>
                    </Link>
                )}
            </nav>
        </article>
    );
}
