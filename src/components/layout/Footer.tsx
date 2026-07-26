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
              className="group flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-2xl font-bold tracking-tight text-[#14532D]"
            >
              <svg
                className="h-7 w-7 text-[#14532D] transition-transform duration-300 group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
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
