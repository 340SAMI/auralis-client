import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Explore Destinations", href: "/destinations" },
    { label: "AI Advisor", href: "/chat" },
    { label: "My Trips", href: "/trips/manage" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  Account: [
    { label: "Log in", href: "/login" },
    { label: "Register", href: "/register" },
    { label: "Profile", href: "/profile" },
  ],
};

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#14532D]/10 bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-14">
        {/* Top row */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <Link
              href="/"
              className="font-[family-name:var(--font-fraunces)] text-2xl tracking-tight text-[#14532D]"
            >
              Auralis
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2320]/60">
              Plan smarter trips with AI-powered itineraries, curated
              destinations, and personalised travel insights.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#14532D]">
                  {group}
                </p>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#1F2320]/60 transition-colors hover:text-[#1F2320]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-[#14532D]/10" />

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-[#1F2320]/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Auralis. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/faq" className="hover:text-[#1F2320] transition-colors">
              Privacy
            </Link>
            <Link href="/faq" className="hover:text-[#1F2320] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
