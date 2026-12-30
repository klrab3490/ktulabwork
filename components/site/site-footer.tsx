import { Link2 } from "lucide-react";
import {
    FaDiscord,
    FaFacebook,
    FaGithub,
    FaInstagram,
    FaLinkedin,
    FaTelegram,
    FaWhatsapp,
    FaXTwitter,
} from "react-icons/fa6";
import { allContributors, site } from "@/lib/labs";

const socials = [
    { label: "GitHub", href: "https://github.com/klrab3490", Icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rahul-a-b-0044b1232/", Icon: FaLinkedin },
    { label: "X", href: "https://twitter.com/klrab_3490_", Icon: FaXTwitter },
    { label: "Instagram", href: "https://www.instagram.com/kl.rab_3490/", Icon: FaInstagram },
    { label: "Facebook", href: "https://www.facebook.com/rahul.bushi/", Icon: FaFacebook },
    { label: "Telegram", href: "https://t.me/klrab_3490", Icon: FaTelegram },
    { label: "WhatsApp", href: "https://wa.me/7994542331?text=Hi", Icon: FaWhatsapp },
    { label: "Discord", href: "https://discordapp.com/users/kl.rab_3490#8475", Icon: FaDiscord },
    { label: "Portfolio", href: "https://rahulab.vercel.app", Icon: Link2 },
];

export function SiteFooter() {
    const contributors = allContributors();
    return (
        <footer className="border-t">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                    <p className="text-sm">
                        Built by{" "}
                        <a href="https://rahulab.vercel.app" className="font-medium underline-offset-4 hover:underline">
                            {site.author.name}
                        </a>{" "}
                        (
                        <a
                            href={`https://github.com/${site.author.github}`}
                            className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                        >
                            @{site.author.github}
                        </a>
                        )
                        {contributors.length > 0 && (
                            <>
                                {" "}
                                with programs by{" "}
                                {contributors.map((c, i) => (
                                    <span key={c.name}>
                                        {i > 0 && (i === contributors.length - 1 ? " and " : ", ")}
                                        <a
                                            href={c.github ? `https://github.com/${c.github}` : undefined}
                                            className="font-medium underline-offset-4 hover:underline"
                                        >
                                            {c.name}
                                        </a>
                                    </span>
                                ))}
                            </>
                        )}
                        .
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Found a bug in a program?{" "}
                        <a href={`${site.repo}/issues`} className="text-primary underline-offset-4 hover:underline">
                            Report it on GitHub
                        </a>
                        .
                    </p>
                </div>
                <ul className="-ml-2 flex flex-wrap items-center">
                    {socials.map(({ label, href, Icon }) => (
                        <li key={label}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                title={label}
                                className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                <Icon className="size-4" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}
