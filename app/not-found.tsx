import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="ruled flex flex-1 items-center">
            <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
                <p className="font-mono text-sm text-muted-foreground">
                    <span className="text-primary">$</span> cd this-page
                </p>
                <p className="mt-1 font-mono text-sm text-destructive">cd: no such file or directory</p>
                <h1 className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">This page doesn&apos;t exist</h1>
                <p className="mt-3 max-w-md text-muted-foreground">
                    The link may be old, or the experiment may not have been added yet. Lab URLs are case-sensitive, so
                    check for /S3 rather than /s3.
                </p>
                <Button asChild className="mt-8">
                    <Link href="/">Go to the home page</Link>
                </Button>
            </div>
        </div>
    );
}
