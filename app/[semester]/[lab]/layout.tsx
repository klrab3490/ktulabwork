import { notFound } from "next/navigation";
import { LabShell } from "@/components/site/lab-shell";
import { getLab, isWritten, semesters } from "@/lib/labs";

export const dynamicParams = false;

export function generateStaticParams() {
    return semesters.flatMap((s) => s.labs.map((l) => ({ semester: s.slug, lab: l.slug })));
}

export default async function LabLayout({ params, children }: LayoutProps<"/[semester]/[lab]">) {
    const { semester, lab: labSlug } = await params;
    const lab = getLab(semester, labSlug);
    if (!lab) notFound();

    return (
        <LabShell
            base={`/${semester}/${lab.slug}`}
            labName={lab.name}
            experiments={lab.experiments.map((e) => ({
                slug: e.slug,
                number: e.number,
                title: e.title,
                written: isWritten(e),
            }))}
        >
            {children}
        </LabShell>
    );
}
