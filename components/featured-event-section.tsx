import Link from "next/link"
import { UPCOMING_EVENT, PAST_EVENTS } from "@/lib/constants"
import { Button } from "@/components/ui/button"

export function FeaturedEventSection() {
  return (
    <section id="events" className="py-24 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
            Our Events
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Celebrating Nepalese culture and supporting our community through meaningful gatherings
          </p>
        </div>

        {/* Upcoming Event - Featured */}
        <div className="mb-20">
          <p className="text-primary text-sm font-medium tracking-wide uppercase mb-6">
            Upcoming Event
          </p>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-4">
                {UPCOMING_EVENT.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {UPCOMING_EVENT.shortDescription}
              </p>
              
              <div className="flex flex-wrap gap-6 mb-8 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Date</p>
                  <p className="text-foreground font-medium">{UPCOMING_EVENT.date}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Location</p>
                  <p className="text-foreground font-medium">{UPCOMING_EVENT.venue}</p>
                </div>
              </div>

              <Button asChild>
                <Link href={`/events/${UPCOMING_EVENT.slug}`}>
                  Learn More
                </Link>
              </Button>
            </div>

            <div className="aspect-[4/3] bg-muted rounded-xl overflow-hidden relative">
              <img 
                src={UPCOMING_EVENT.image} 
                alt={UPCOMING_EVENT.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  {UPCOMING_EVENT.year}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Past Events */}
        <div>
          <p className="text-primary text-sm font-medium tracking-wide uppercase mb-6">
            Past Events
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {PAST_EVENTS.map((event) => (
              <Link 
                key={event.slug} 
                href={`/events/${event.slug}`}
                className="group block"
              >
                <article className="bg-card border border-border rounded-xl overflow-hidden transition-shadow hover:shadow-md">
                  <div className="aspect-[16/10] bg-muted relative">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-foreground/80 text-background text-xs font-medium rounded-full">
                        {event.year}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {event.shortDescription}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{event.date}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{event.venue}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" asChild>
              <Link href="/events">
                View All Events
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
