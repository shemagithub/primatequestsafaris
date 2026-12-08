import { useMemo } from "react";
import { Link, useRoute } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import PageTransition from "@/components/ui/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Seo from "@/components/seo/Seo";
import SeoImage from "@/components/seo/SeoImage";
import NotFound from "@/pages/not-found";
import { useSite } from "@/context/SiteContext";
import { getDestination } from "@/data/destinations";
import type { Tour } from "@/data/tours";
import { breadcrumbJsonLd, graphJsonLd, organizationJsonLd, truncateMeta } from "@/lib/seo";
import { ArrowRight, Clock, MapPin } from "lucide-react";

function toursForDestination(tours: Tour[], parkMatch: string[]) {
  const needles = parkMatch.map((item) => item.toLowerCase());
  return tours.filter((tour) => {
    const haystack = `${tour.park} ${tour.title} ${tour.description}`.toLowerCase();
    return needles.some((needle) => haystack.includes(needle));
  });
}

export default function DestinationDetail() {
  const [, params] = useRoute("/destinations/:slug");
  const slug = params?.slug || "";
  const { tours, settings, destinations } = useSite();
  const destination = slug === "region" ? undefined : getDestination(slug, destinations);

  const related = useMemo(() => {
    if (!destination) return [];
    return toursForDestination(tours, destination.parkMatch);
  }, [destination, tours]);

  const nearby = useMemo(() => {
    if (!destination) return [];
    return destinations.filter((item) => item.slug !== destination.slug).slice(0, 3);
  }, [destination, destinations]);

  const jsonLd = useMemo(() => {
    if (!destination) return undefined;
    return graphJsonLd(
      organizationJsonLd(settings),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Destinations", path: "/destinations" },
        { name: destination.name, path: destination.href },
      ]),
    );
  }, [destination, settings]);

  if (!destination) return <NotFound />;

  return (
    <PageTransition>
      <Seo
        title={`${destination.name} | Destinations`}
        description={truncateMeta(destination.summary)}
        path={destination.href}
        jsonLd={jsonLd}
      />
      <Navbar />
      <main id="main-content">
        <section className="relative pt-36 sm:pt-44 md:pt-52 pb-16 sm:pb-20 bg-primary text-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 80px)",
            }}
          />
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent mb-4">Destination</p>
              <h1 className="text-4xl sm:text-6xl text-display mb-6">{destination.name}</h1>
              <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed">{destination.summary}</p>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="grid lg:grid-cols-[1.4fr_0.9fr] gap-12 lg:gap-16">
              <div>
                <ScrollReveal>
                  <div className="space-y-5 text-muted-foreground font-sans leading-relaxed text-[1.05rem]">
                    {destination.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </div>
                </ScrollReveal>

                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/contact">
                    <span className="inline-flex items-center gap-3 bg-[#c9a227] text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-primary hover:text-[#f3eee4] transition-colors">
                      Plan this destination
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                  <Link href="/tours">
                    <span className="inline-flex items-center gap-3 border border-primary/20 text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
                      View expeditions
                    </span>
                  </Link>
                </div>
              </div>

              <div className="space-y-8">
                <div className="border border-[#c9a227]/35 bg-[#f7f1e4]/55 p-6 sm:p-7">
                  <h2 className="font-serif italic text-2xl text-primary mb-4">Highlights</h2>
                  <ul className="space-y-3">
                    {destination.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-muted-foreground font-sans">
                        <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#c9a227] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border border-border p-6 sm:p-7">
                  <h2 className="font-serif italic text-2xl text-primary mb-4">Best for</h2>
                  <ul className="space-y-3">
                    {destination.bestFor.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-muted-foreground font-sans">
                        <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#c9a227] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-[#f3eee4] border-y border-[#c9a227]/25">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c9a227] mb-2">Expeditions</p>
                <h2 className="text-3xl font-serif text-primary">Trips featuring {destination.name}</h2>
              </div>
              <Link href="/tours">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary hover:text-[#c9a227] cursor-pointer">
                  All expeditions
                </span>
              </Link>
            </div>

            {related.length ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {related.map((tour, index) => (
                  <ScrollReveal key={tour.id} delay={index * 0.06}>
                    <Link href={`/tours/${tour.id}`}>
                      <article className="group bg-card h-full flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all cursor-pointer overflow-hidden">
                        <div className="relative h-52 overflow-hidden">
                          <SeoImage
                            src={tour.image}
                            alt={tour.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                          <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-3">
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={12} className="text-[#c9a227]" /> {tour.park}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} className="text-[#c9a227]" /> {tour.duration}
                            </span>
                          </div>
                          <h3 className="font-serif text-2xl text-primary mb-2 group-hover:text-[#c9a227] transition-colors">
                            {tour.title}
                          </h3>
                          <p className="text-sm text-muted-foreground font-sans line-clamp-3 mb-5 flex-grow">
                            {tour.description}
                          </p>
                          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                            View expedition
                            <ArrowRight size={14} />
                          </span>
                        </div>
                      </article>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <div className="border border-[#c9a227]/35 bg-white/50 p-8 sm:p-10 max-w-2xl">
                <p className="font-sans text-muted-foreground mb-6">
                  We tailor journeys to {destination.name}. Share your dates and we will craft the itinerary.
                </p>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-3 bg-[#c9a227] text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-primary hover:text-[#f3eee4] transition-colors">
                    Enquire now
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </div>
            )}
          </div>
        </section>

        {nearby.length ? (
          <section className="py-14 sm:py-16 bg-background">
            <div className="container mx-auto px-4 md:px-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-primary mb-8">More destinations</h2>
              <div className="grid sm:grid-cols-3 gap-5">
                {nearby.map((item) => (
                  <Link key={item.slug} href={item.href}>
                    <article className="group border border-border p-5 hover:border-[#c9a227] transition-colors cursor-pointer h-full">
                      <h3 className="font-serif text-xl text-primary mb-2 group-hover:text-[#c9a227] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-sans line-clamp-2">{item.summary}</p>
                    </article>
                  </Link>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/destinations">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-primary/70 hover:text-[#c9a227] cursor-pointer">
                    ← All destinations A–Z
                  </span>
                </Link>
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <WhatsAppCTA />
      <Footer />
    </PageTransition>
  );
}
