import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants"
import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-4 sm:px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-3">
              <img 
                src={SITE_CONFIG.logo} 
                alt={SITE_CONFIG.name}
                className="w-8 h-8 rounded object-cover"
              />
              <span className="text-foreground font-medium text-sm">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Federal Corporation #{SITE_CONFIG.corporationNumber}
            </p>
          </div>

          <nav className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm text-center">
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
