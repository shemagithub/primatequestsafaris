import { useMemo } from "react";
import { Link } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import PageTransition from "@/components/ui/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Seo from "@/components/seo/Seo";
import { useSite } from "@/context/SiteContext";
import { breadcrumbJsonLd, graphJsonLd, organizationJsonLd, pageMeta } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

export default function Destinations() {
  const { settings, destinations, destinationRegions } = useSite();
  const sorted = useMemo(
    () => [...destinations].sort((a, b) => a.name.localeCompare(b.name)),
    [destinations],
  );
  const jsonLd = useMemo(
    () =>
      graphJsonLd(
        organizationJsonLd(settings),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Destinations", path: "/destinations" },
        ]),
      ),
    [settings],
  );

  return (
    <PageTransition>
      <Seo
        title={pageMeta.destinations.title}
        description={pageMeta.destinations.description}
        path={pageMeta.destinations.path}
        jsonLd={jsonLd}
      />
      <Navbar />
      <main id="main-content">
        <section className="relative pt-36 sm:pt-44 md:pt-52 pb-16 sm:pb-24 md:pb-32 bg-primary text-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 80px)",
            }}
          />
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl text-center">
            <ScrollReveal>
              <h1 className="text-4xl sm:text-6xl md:text-8xl text-display mb-6 sm:mb-8">Destinations</h1>
              <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
                <div className="h-px w-12 sm:w-24 bg-accent" />
                <div className="w-3 h-3 rotate-45 bg-accent" />
                <div className="h-px w-12 sm:w-24 bg-accent" />
              </div>
              <p className="text-base sm:text-xl text-white/80 font-sans leading-relaxed text-balance">
                Parks, forests, and plains across Rwanda and East Africa — choose a place, then shape the journey.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-[#f3eee4] border-b border-[#c9a227]/30">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="font-serif italic text-3xl text-primary mb-6">Explore by region</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {destinationRegions.map((region) => (
                <Link key={region.slug} href={`/destinations/region/${region.slug}`}>
                  <div className="border border-[#c9a227]/35 bg-white/50 px-5 py-4 hover:border-[#c9a227] transition-colors cursor-pointer h-full">
                    <p className="font-serif text-xl text-primary mb-1">{region.name}</p>
                    <p className="text-sm text-muted-foreground font-sans line-clamp-2">{region.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c9a227] mb-2">A–Z</p>
                <h2 className="text-3xl sm:text-4xl font-serif text-primary">All destinations</h2>
              </div>
              <Link href="/tours">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary hover:text-[#c9a227] cursor-pointer">
                  View all expeditions
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sorted.map((destination, index) => (
                <ScrollReveal key={destination.slug} delay={index * 0.03}>
                  <Link href={destination.href}>
                    <article className="group h-full border border-border bg-card p-6 hover:border-[#c9a227] transition-colors cursor-pointer">
                      <h3 className="font-serif text-2xl text-primary mb-2 group-hover:text-[#c9a227] transition-colors">
                        {destination.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-sans line-clamp-3 mb-4">
                        {destination.summary}
                      </p>
                      <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                        Explore
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <WhatsAppCTA />
      <Footer />
    </PageTransition>
  );
}
