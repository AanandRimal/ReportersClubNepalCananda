import Link from "next/link"
import { UPCOMING_EVENT, PAST_EVENTS, SITE_CONFIG } from "@/lib/constants"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: `Events | ${SITE_CONFIG.name}`,
  description: "Discover our upcoming and past cultural events celebrating Nepalese heritage in Toronto, Canada.",
}

export default function EventsPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">
                Events
              </p>
              <h1 className="text-4xl sm:text-5xl font-semibold text-foreground tracking-tight mb-4">
                Our Cultural Celebrations
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Join us in celebrating Nepalese culture, supporting our community, and making a positive impact.
              </p>
            </div>

            {/* Upcoming Event */}
            <div className="mb-20">
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-border" />
                Upcoming
              </h2>
              
              <Link 
                href={`/events/${UPCOMING_EVENT.slug}`}
                className="group block"
              >
                <article className="border border-border rounded-xl overflow-hidden bg-card hover:border-primary/30 transition-all duration-300">
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-2 aspect-[4/3] md:aspect-auto bg-muted relative overflow-hidden">
                      <img 
                        src={UPCOMING_EVENT.image} 
                        alt={UPCOMING_EVENT.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                          {UPCOMING_EVENT.year}
                        </span>
                      </div>
                    </div>
                    <div className="md:col-span-3 p-8 flex flex-col justify-center">
                      <p className="text-primary text-sm font-medium mb-2">{UPCOMING_EVENT.date}</p>
                      <h3 className="text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {UPCOMING_EVENT.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {UPCOMING_EVENT.shortDescription}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {UPCOMING_EVENT.venue}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            </div>

            {/* Past Events */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-border" />
                Past Events
              </h2>
              
              <div className="grid gap-6">
                {PAST_EVENTS.map((event) => (
                  <Link 
                    key={event.slug}
                    href={`/events/${event.slug}`}
                    className="group block"
                  >
                    <article className="border border-border rounded-xl overflow-hidden bg-card hover:border-primary/30 transition-all duration-300">
                      <div className="grid md:grid-cols-5 gap-0">
                        <div className="md:col-span-2 aspect-[4/3] md:aspect-auto bg-muted relative overflow-hidden">
                          <img 
                            src={event.image} 
                            alt={event.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-foreground/10 text-foreground text-xs font-medium rounded-full backdrop-blur-sm">
                              {event.year}
                            </span>
                          </div>
                        </div>
                        <div className="md:col-span-3 p-8 flex flex-col justify-center">
                          <p className="text-muted-foreground text-sm mb-2">{event.date}</p>
                          <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                            {event.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            {event.shortDescription}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {event.venue}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
