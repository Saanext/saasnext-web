'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const mainNav = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

const authRoutes = [
    '/login',
    '/admin-login',
    '/dashboard',
    '/admin'
];

export function SiteHeader() {
    const pathname = usePathname();

    const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

    if (isAuthRoute) {
        return null;
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <Logo className="h-8 w-auto" />
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        {mainNav.map(item => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "transition-colors hover:text-foreground/80",
                                    pathname === item.href ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                       {/* Mobile nav can be added here */}
                    </div>
                    <nav className="flex items-center">
                        <Button asChild>
                            <Link href="/login">Client Login</Link>
                        </Button>
                    </nav>
                </div>
            </div>
        </header>
    );
}
