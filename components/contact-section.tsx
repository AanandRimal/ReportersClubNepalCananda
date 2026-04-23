import { SITE_CONFIG } from "@/lib/constants"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
              Get in Touch
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Have questions about our events or want to get involved? We&apos;d love to hear from you. Reach out and we&apos;ll get back to you as soon as possible.
            </p>
          </div>

          <div className="space-y-6">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-start gap-4 p-5 border border-border rounded-lg hover:border-primary/30 transition-colors group"
            >
              <span className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </span>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Email</p>
                <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                  {SITE_CONFIG.email}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 border border-border rounded-lg">
              <span className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </span>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Location</p>
                <p className="text-foreground font-medium">{SITE_CONFIG.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
