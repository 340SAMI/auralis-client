"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { authClient } from "@/lib/auth-client";

const loggedOutLinks = [
    { href: "/", label: "Home" },
    { href: "/destinations", label: "Destinations" },
    { href: "/about", label: "About" },
];

const loggedInLinks = [
    { href: "/", label: "Home" },
    { href: "/destinations", label: "Destinations" },
    { href: "/trips/manage", label: "My Trips" },
    { href: "/chat", label: "Chat" },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = authClient.useSession();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileOpen(false);
        setDropdownOpen(false);
    }, [pathname]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await authClient.signOut();
        setDropdownOpen(false);
        router.push("/login");
    };

    const links = session ? loggedInLinks : loggedOutLinks;

    return (
        <header
            className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${scrolled ? "shadow-sm" : ""
                } bg-[#FAFAF8]/95 backdrop-blur border-b border-[#14532D]/10`}
        >
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
                <Link
                    href="/"
                    className="group flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-xl font-bold tracking-tight text-[#14532D]"
                >
                    <svg
                        className="h-6 w-6 text-[#14532D] transition-transform duration-300 group-hover:scale-110"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* A beautiful abstract compass/mountain travel symbol */}
                        <path
                            d="M12 2L2 22H22L12 2Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                            className="transition-colors group-hover:stroke-[#F97316]"
                        />
                        <path
                            d="M12 2V12"
                            stroke="#F97316"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <path
                            d="M12 12L7 17"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <circle
                            cx="12"
                            cy="12"
                            r="1.5"
                            fill="#F97316"
                        />
                    </svg>
                    <span className="bg-gradient-to-r from-[#14532D] via-[#14532D] to-[#F97316] bg-clip-text text-transparent">
                        Auralis
                    </span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden items-center gap-8 md:flex">
                    {links.map((link) => {
                        const active = pathname === link.href;
                        return (
                            <li key={link.href} className="relative">
                                <Link
                                    href={link.href}
                                    className={`font-[family-name:var(--font-inter)] text-sm transition-colors ${active ? "text-[#14532D]" : "text-[#1F2320]/70 hover:text-[#1F2320]"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                                {active && (
                                    <motion.div
                                        layoutId="route-trail"
                                        className="absolute -bottom-2 left-0 right-0 flex justify-center gap-[3px]"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    >
                                        {[0, 1, 2].map((i) => (
                                            <span
                                                key={i}
                                                className="h-[3px] w-[3px] rounded-full bg-[#F97316]"
                                                style={{ opacity: 1 - i * 0.25 }}
                                            />
                                        ))}
                                    </motion.div>
                                )}
                            </li>
                        );
                    })}
                </ul>

                {/* Desktop auth actions */}
                <div className="hidden items-center gap-4 md:flex">
                    {session ? (
                        /* Profile avatar + dropdown */
                        <div ref={dropdownRef} className="relative">
                            <button
                                onClick={() => setDropdownOpen((o) => !o)}
                                aria-label="Open profile menu"
                                aria-expanded={dropdownOpen}
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#14532D] font-[family-name:var(--font-inter)] text-sm font-medium text-[#FAFAF8] transition-opacity hover:opacity-85 focus:outline-none"
                            >
                                {session.user.name?.[0]?.toUpperCase() ?? "U"}
                            </button>

                            <AnimatePresence>
                                {dropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95, y: -4 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                                        transition={{ duration: 0.15, ease: "easeOut" }}
                                        className="absolute right-0 mt-2 w-44 origin-top-right rounded-xl border border-[#14532D]/10 bg-[#FAFAF8] py-1 shadow-lg"
                                    >
                                        {/* User info */}
                                        <div className="border-b border-[#14532D]/10 px-4 py-2.5">
                                            <p className="truncate text-xs font-semibold text-[#1F2320]">
                                                {session.user.name ?? "User"}
                                            </p>
                                            <p className="truncate text-xs text-[#1F2320]/50">
                                                {session.user.email}
                                            </p>
                                        </div>

                                        <Link
                                            href="/profile"
                                            onClick={() => setDropdownOpen(false)}
                                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-[#1F2320]/70 transition-colors hover:bg-[#14532D]/5 hover:text-[#14532D]"
                                        >
                                            {/* person icon */}
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                            </svg>
                                            Profile
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-500 transition-colors hover:bg-red-50 hover:text-red-600"
                                        >
                                            {/* logout icon */}
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                                            </svg>
                                            Log out
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="font-[family-name:var(--font-inter)] text-sm text-[#1F2320]/70 hover:text-[#1F2320]"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="rounded-full bg-[#F97316] px-4 py-2 font-[family-name:var(--font-inter)] text-sm font-medium text-white transition-opacity hover:opacity-90"
                            >
                                Get started
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile toggle */}
                <button
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen((o) => !o)}
                    className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
                >
                    <motion.span
                        animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                        className="h-[2px] w-5 bg-[#1F2320]"
                    />
                    <motion.span
                        animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="h-[2px] w-5 bg-[#1F2320]"
                    />
                    <motion.span
                        animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                        className="h-[2px] w-5 bg-[#1F2320]"
                    />
                </button>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-[#14532D]/10 md:hidden"
                    >
                        <ul className="flex flex-col gap-1 px-5 py-4">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`block rounded-lg px-3 py-2 font-[family-name:var(--font-inter)] text-sm ${pathname === link.href
                                            ? "bg-[#14532D]/8 text-[#14532D]"
                                            : "text-[#1F2320]/70"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}

                            {/* Mobile auth section */}
                            <li className="mt-2 flex flex-col gap-1 border-t border-[#14532D]/10 pt-3">
                                {session ? (
                                    <>
                                        <div className="px-3 py-1">
                                            <p className="text-xs font-semibold text-[#1F2320]">{session.user.name ?? "User"}</p>
                                            <p className="truncate text-xs text-[#1F2320]/50">{session.user.email}</p>
                                        </div>
                                        <Link
                                            href="/profile"
                                            className="rounded-lg px-3 py-2 font-[family-name:var(--font-inter)] text-sm text-[#1F2320]/70 hover:text-[#14532D]"
                                        >
                                            Profile
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="rounded-lg px-3 py-2 text-left font-[family-name:var(--font-inter)] text-sm text-red-500"
                                        >
                                            Log out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="rounded-lg px-3 py-2 font-[family-name:var(--font-inter)] text-sm text-[#1F2320]/70"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="rounded-full bg-[#F97316] px-4 py-2 text-center font-[family-name:var(--font-inter)] text-sm font-medium text-white"
                                        >
                                            Get started
                                        </Link>
                                    </>
                                )}
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}