'use client';

import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import Link from 'next/link';

const authRoutes = [
    '/login',
    '/admin-login',
    '/dashboard',
    '/admin'
];

export function SiteFooter() {
    const pathname = usePathname();

    const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

    if (isAuthRoute) {
        return null;
    }

    return (
        <footer className="border-t">
            <div className="container py-8 flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center gap-2">
                    <Logo className="h-8 w-auto" />
                    <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SaaSNext, Inc.</p>
                </div>
                <nav className="flex items-center gap-4 mt-4 md:mt-0">
                    <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">About</Link>
                    <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link>
                    <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Client Portal</Link>
                </nav>
            </div>
        </footer>
    );
}
