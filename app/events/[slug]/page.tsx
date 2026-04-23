import Link from "next/link"
import { notFound } from "next/navigation"
import { UPCOMING_EVENT, PAST_EVENTS, SITE_CONFIG } from "@/lib/constants"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

type EventType = typeof UPCOMING_EVENT | (typeof PAST_EVENTS)[number]

function getEvent(slug: string): EventType | null {
  if (UPCOMING_EVENT.slug === slug) {
    return UPCOMING_EVENT
  }
  const pastEvent = PAST_EVENTS.find((event) => event.slug === slug)
  return pastEvent || null
}

function isUpcomingEvent(event: EventType): event is typeof UPCOMING_EVENT {
  return "vision" in event
}

export async function generateStaticParams() {
  const slugs = [UPCOMING_EVENT.slug, ...PAST_EVENTS.map((e) => e.slug)]
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = getEvent(slug)
  if (!event) return { title: "Event Not Found" }
  
  return {
    title: `${event.title} | ${SITE_CONFIG.name}`,
    description: event.shortDescription,
  }
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = getEvent(slug)

  if (!event) {
    notFound()
  }

  const isUpcoming = isUpcomingEvent(event)

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative">
          <div className="aspect-[21/9] bg-muted relative">
            <img 
              src={event.image} 
              alt={event.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          </div>
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-32 relative z-10">
            <div className="bg-card border border-border rounded-xl p-8 sm:p-12">
              <div className="flex items-center gap-3 mb-4">
                <Link 
                  href="/events" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Events
                </Link>
                <span className="text-muted-foreground/50">/</span>
                <span className="text-sm text-foreground">{event.year}</span>
              </div>
              
              {isUpcoming && (
                <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-4">
                  Upcoming Event
                </span>
              )}
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground tracking-tight mb-4 text-balance">
                {event.title}
              </h1>
              
              <p className="text-muted-foreground text-lg mb-8 text-pretty">
                {isUpcoming ? event.tagline : event.shortDescription}
              </p>
              
              <div className="flex flex-wrap gap-6 text-sm mb-6">
                <div>
                  <p className="text-muted-foreground mb-1">Date</p>
                  <p className="text-foreground font-medium">{event.date}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Venue</p>
                  <p className="text-foreground font-medium">
                    {"venueAddress" in event ? `${event.venue}, ${event.venueAddress}` : event.venue}
                  </p>
                </div>
              </div>

              {isUpcoming && "pdfDownload" in event && event.pdfDownload && (
                <div className="flex items-center gap-4">
                  <a
                    href={event.pdfDownload}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7,10 12,15 17,10"/>
                      <line x1="12" x2="12" y1="15" y2="3"/>
                    </svg>
                    Download Event Details
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-4">About This Event</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {isUpcoming && (
                  <blockquote className="border-l-2 border-primary pl-6 py-2">
                    <p className="text-foreground text-lg italic">
                      &ldquo;{event.tagline}&rdquo;
                    </p>
                  </blockquote>
                )}

                {isUpcoming && event.objectives && (
                  <div>
                    <h2 className="text-xl font-semibold text-foreground mb-6">Our Objectives</h2>
                    <p className="text-muted-foreground mb-6">
                      A portion of the event&apos;s proceeds and outreach efforts will contribute toward:
                    </p>
                    <div className="space-y-6">
                      {event.objectives.map((objective, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <span className="w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center flex-shrink-0">
                            {index + 1}
                          </span>
                          <div>
                            <h3 className="text-foreground font-medium mb-1">{objective.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">{objective.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {isUpcoming && event.vision && (
                  <div>
                    <h2 className="text-xl font-semibold text-foreground mb-4">Our Vision</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {event.vision}
                    </p>
                  </div>
                )}

                {"highlights" in event && event.highlights && (
                  <div>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      {isUpcoming ? "What to Expect" : "Event Highlights"}
                    </h2>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {event.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {"artists" in event && event.artists && event.artists.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-foreground mb-4">Featured Artists</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {event.artists.map((artist, index) => (
                        <div 
                          key={index} 
                          className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg"
                        >
                          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                            <span className="text-muted-foreground text-xs font-medium">
                              {artist.name.split(" ").map(n => n[0]).join("")}
                            </span>
                          </div>
                          <div>
                            <p className="text-foreground font-medium">{artist.name}</p>
                            <p className="text-muted-foreground text-sm">{artist.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {isUpcoming && event.organizersDescription && (
                    <div className="bg-muted/50 rounded-xl p-6">
                      <h3 className="text-sm font-medium text-foreground uppercase tracking-wide mb-4">
                        Organizers &amp; Partnerships
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {event.organizersDescription}
                      </p>
                      {event.partners && (
                        <div className="pt-4 border-t border-border">
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Partners</p>
                          <div className="space-y-1">
                            {event.partners.map((partner) => (
                              <p key={partner} className="text-foreground text-sm font-medium">
                                {partner}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-muted/50 rounded-xl p-6">
                    <h3 className="text-sm font-medium text-foreground uppercase tracking-wide mb-4">
                      Questions?
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Get in touch with us for more information about this event.
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex items-center text-primary text-sm font-medium hover:underline break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>

                  <Link
                    href="/events"
                    className="block text-center py-3 px-4 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
                  >
                    View All Events
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
