import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center px-4 sm:px-6 pt-16">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-primary text-sm font-medium tracking-wide uppercase mb-6">
          Non-Profit Organization
        </p>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground tracking-tight leading-[1.1] text-balance mb-6">
          {SITE_CONFIG.name}
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
          Dedicated to promoting Nepalese culture, supporting children, and raising awareness for mental health in Canada since {SITE_CONFIG.foundedYear}.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="min-w-[160px]">
            <Link href="/events">Our Events</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="min-w-[160px]">
            <Link href="#about">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
