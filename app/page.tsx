import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { SearchTrigger } from "@/components/site/search";
import { SemesterTree, type TreeRow } from "@/components/site/semester-tree";
import { labProgress, semesters, site } from "@/lib/labs";

function buildTreeRows(): TreeRow[] {
    const rows: TreeRow[] = [];
    semesters.forEach((s, si) => {
        const lastSem = si === semesters.length - 1;
        rows.push({
            href: `/${s.slug}`,
            prefix: lastSem ? "└── " : "├── ",
            label: `${s.slug.toLowerCase()}/`,
            meta: s.labs.length === 0 ? "(empty)" : undefined,
            dim: s.labs.length === 0,
        });
        s.labs.forEach((l, li) => {
            const { total } = labProgress(l);
            rows.push({
                href: `/${s.slug}/${l.slug}`,
                prefix: `${lastSem ? "    " : "│   "}${li === s.labs.length - 1 ? "└── " : "├── "}`,
                label: l.slug.toLowerCase(),
                meta: total ? `${total} experiments` : "no experiments yet",
                dim: total === 0,
            });
        });
    });
    return rows;
}

const recordSections = [
    { name: "Aim", text: "What the program has to do, in one line." },
    { name: "Algorithm", text: "Numbered steps you can copy into your record." },
    { name: "Program", text: "Full source with syntax highlighting and a copy button." },
    { name: "Output", text: "A sample run, so you know what to expect." },
    { name: "Result", text: "The closing statement for your record." },
];

export default function Home() {
    const allExperiments = semesters.flatMap((s) => s.labs).flatMap((l) => l.experiments);
    const totalExperiments = allExperiments.length;
    const totalPrograms = allExperiments.reduce((n, e) => n + (e.programs?.length ?? 0), 0);
    const totalLabs = semesters.reduce((n, s) => n + s.labs.length, 0);

    return (
        <>
            <section className="ruled border-b">
                <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-center">
                    <div>
                        <h1 className="max-w-xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                            KTU CSE lab programs, sorted by semester.
                        </h1>
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                            {totalPrograms} programs for {totalExperiments} experiments across {totalLabs} labs, from data
                            structures in S3 to the compiler lab in S7. Find one, read it, run it.
                        </p>
                        <div className="mt-8">
                            <SearchTrigger size="lg" />
                            <p className="mt-3 hidden text-sm text-muted-foreground sm:block">
                                Press <kbd className="rounded border bg-muted px-1.5 font-mono text-xs">/</kbd> on any page to
                                search.
                            </p>
                        </div>
                    </div>
                    <SemesterTree rows={buildTreeRows()} />
                </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
                <h2 className="text-2xl font-semibold tracking-tight">Every experiment follows the record format</h2>
                <p className="mt-2 max-w-xl text-muted-foreground">
                    Same five sections, same order, on every page. Write your record straight from the screen.
                </p>
                <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-5">
                    {recordSections.map((s, i) => (
                        <li key={s.name} className="bg-background p-5">
                            <span className="font-mono text-sm text-primary">{i + 1}.</span>
                            <h3 className="mt-2 font-semibold">{s.name}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="border-t bg-card/40">
                <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-xl font-semibold tracking-tight">Have a program that works?</h2>
                        <p className="mt-1 max-w-lg text-muted-foreground">
                            Add it to the repo and your name goes on the experiment page.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button asChild>
                            <a href={site.repo} target="_blank" rel="noreferrer">
                                <FaGithub /> Contribute on GitHub
                            </a>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/S3">Browse Semester 3</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
