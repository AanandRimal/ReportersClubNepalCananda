import { ABOUT_CONTENT, SITE_CONFIG } from "@/lib/constants"

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">
              About Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-6">
              Who We Are
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>{ABOUT_CONTENT.description}</p>
              <p>{ABOUT_CONTENT.mission}</p>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Federal Corporation #{SITE_CONFIG.corporationNumber}
            </p>
          </div>

          <div className="space-y-4">
            {ABOUT_CONTENT.activities.map((activity, index) => (
              <div
                key={activity.title}
                className="p-6 border border-border rounded-lg hover:border-primary/20 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded bg-primary/10 text-primary text-sm font-medium flex items-center justify-center flex-shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-foreground font-medium mb-2">
                      {activity.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
