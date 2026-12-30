import Link from "next/link";
import { Fragment } from "react";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
    return (
        <Breadcrumb>
            <BreadcrumbList className="font-mono text-xs">
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/">~</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                {items.map((item) => (
                    <Fragment key={item.label}>
                        <BreadcrumbSeparator>/</BreadcrumbSeparator>
                        <BreadcrumbItem>
                            {item.href ? (
                                <BreadcrumbLink asChild>
                                    <Link href={item.href}>{item.label}</Link>
                                </BreadcrumbLink>
                            ) : (
                                <BreadcrumbPage>{item.label}</BreadcrumbPage>
                            )}
                        </BreadcrumbItem>
                    </Fragment>
                ))}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
