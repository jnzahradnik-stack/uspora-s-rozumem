import { MapPin, Star, Phone, Quote } from "lucide-react"
import ContactForm from "../components/ContactForm"
import { TESTIMONIALS } from "../data/testimonials"

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-label="5 z 5 hvězdiček">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  )
}

export default function References() {
  return (
    <div>
      <section className="bg-[#14233a] pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block text-white/50 text-xs font-semibold tracking-widest uppercase mb-6 border border-white/20 px-3 py-1 rounded-full">
            Reference
          </span>
          <h1
            className="text-white text-4xl md:text-6xl font-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Zkušenosti klientů,
            <br />
            <em className="not-italic" style={{ color: "#a8d5b8" }}>
              jejich vlastními slovy.
            </em>
          </h1>
          <p className="text-white/70 text-xl max-w-2xl">
            Skutečné reference od lidí, kterým Martin pomohl s hypotékou,
            energiemi, dotací nebo celkovým nastavením financí.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10 pt-10 border-t border-white/10">
            {[
              { value: "600+", label: "spokojených klientů" },
              { value: "1,2 mld. Kč", label: "realizovaných úvěrů" },
              { value: "15+ let", label: "zkušeností" },
              { value: "4,9 / 5", label: "hodnocení klientů" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="text-white text-2xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.value}
                </div>
                <div className="text-white/50 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <article
                key={testimonial.name}
                className="relative bg-white rounded-3xl border border-border p-7 md:p-8 flex flex-col shadow-sm"
              >
                <Quote
                  size={32}
                  className="absolute right-7 top-7 text-accent/10"
                />
                <div className="flex items-center justify-between gap-4 mb-6 pr-10">
                  <StarRating />
                  {testimonial.highlight && (
                    <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {testimonial.highlight}
                    </span>
                  )}
                </div>
                <blockquote className="text-foreground/80 leading-relaxed flex-1 mb-7">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="pt-5 border-t border-border">
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin size={11} />
                      {testimonial.location}
                    </span>
                    <span className="text-accent font-medium">
                      {testimonial.service}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-8">
            Reference jsou převzaty z původního webu Úspora s rozumem.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2
            className="text-3xl font-bold text-foreground mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Zkušenosti, na kterých záleží
          </h2>
          <p className="text-muted-foreground mb-12">
            Srozumitelná pomoc rodinám v celé České republice.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                value: "600+",
                label: "spokojených klientů",
                sub: "rodiny i podnikatelé",
              },
              {
                value: "1,2 mld. Kč",
                label: "objem úvěrů",
                sub: "realizované financování",
              },
              {
                value: "4,9 / 5",
                label: "hodnocení klientů",
                sub: "osobní a lidský přístup",
              },
              {
                value: "15+ let",
                label: "v oboru",
                sub: "nepřetržitě od roku 2009",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-background rounded-2xl p-6 border border-border"
              >
                <div
                  className="text-3xl font-bold text-foreground mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.value}
                </div>
                <div className="text-foreground/80 text-sm font-medium mb-1">
                  {s.label}
                </div>
                <div className="text-muted-foreground text-xs">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                Chcete být dalším příběhem?
              </span>
              <h2
                className="text-4xl font-bold text-foreground mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Začněte konzultací zdarma
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Přijedu za vámi, projdeme vaši situaci a srozumitelně vám ukážu,
                kde a o kolik můžete ušetřit. Bez závazků.
              </p>
              <a
                href="tel:+420606688288"
                className="inline-flex items-center gap-3 group mb-6"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Phone
                    size={17}
                    className="text-accent group-hover:text-white transition-colors"
                  />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    Zavolat přímo
                  </div>
                  <div className="font-semibold text-foreground text-lg">
                    +420 606 688 288
                  </div>
                </div>
              </a>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
