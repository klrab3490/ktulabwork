import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Crumbs } from "@/components/site/crumbs";
import { getSemester, labProgress, semesters, site } from "@/lib/labs";

export const dynamicParams = false;

export function generateStaticParams() {
    return semesters.map((s) => ({ semester: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[semester]">): Promise<Metadata> {
    const s = getSemester((await params).semester);
    return { title: s ? `Semester ${s.number}` : undefined };
}

export default async function SemesterPage({ params }: PageProps<"/[semester]">) {
    const semester = getSemester((await params).semester);
    if (!semester) notFound();

    return (
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
            <Crumbs items={[{ label: semester.slug.toLowerCase() }]} />
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Semester {semester.number}</h1>

            {semester.labs.length === 0 ? (
                <div className="mt-10 max-w-xl rounded-lg border border-dashed p-8">
                    <h2 className="font-semibold">No labs here yet</h2>
                    <p className="mt-2 text-muted-foreground">
                        Semester {semester.number} labs haven&apos;t been added. If you have the programs, you can add
                        this semester yourself.
                    </p>
                    <Button asChild variant="outline" className="mt-5">
                        <a href={site.repo} target="_blank" rel="noreferrer">
                            <FaGithub /> Add labs on GitHub
                        </a>
                    </Button>
                </div>
            ) : (
                <>
                    <p className="mt-2 text-muted-foreground">
                        {semester.labs.length} {semester.labs.length === 1 ? "lab" : "labs"} this semester.
                    </p>
                    <ul className="mt-8 divide-y rounded-lg border">
                        {semester.labs.map((lab) => {
                            const { written, total } = labProgress(lab);
                            return (
                                <li key={lab.slug}>
                                    <Link
                                        href={`/${semester.slug}/${lab.slug}`}
                                        className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 p-5 transition-colors hover:bg-accent/50 sm:grid-cols-[6rem_1fr_auto_auto]"
                                    >
                                        <span className="font-mono text-sm text-primary">{lab.code}</span>
                                        <span className="font-medium">{lab.name}</span>
                                        <span className="col-start-2 text-sm text-muted-foreground sm:col-start-auto">
                                            {total === 0
                                                ? "No experiments yet"
                                                : `${total} experiments, ${written} written`}
                                        </span>
                                        <ChevronRight className="row-span-2 size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:row-span-1" />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </>
            )}
        </div>
    );
}
