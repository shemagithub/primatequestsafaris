import { useMemo } from "react";
import { Link, useRoute } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import PageTransition from "@/components/ui/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Seo from "@/components/seo/Seo";
import NotFound from "@/pages/not-found";
import { useSite } from "@/context/SiteContext";
import {
  destinationsForRegion,
  getDestinationRegion,
} from "@/data/destinations";
import { breadcrumbJsonLd, graphJsonLd, organizationJsonLd, truncateMeta } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

export default function DestinationRegion() {
  const [, params] = useRoute("/destinations/region/:slug");
  const slug = params?.slug || "";
  const { settings, destinations, destinationRegions } = useSite();
  const region = getDestinationRegion(slug, destinationRegions);
  const places = region ? destinationsForRegion(region, destinations) : [];

  const jsonLd = useMemo(() => {
    if (!region) return undefined;
    return graphJsonLd(
      organizationJsonLd(settings),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Destinations", path: "/destinations" },
        { name: region.name, path: `/destinations/region/${region.slug}` },
      ]),
    );
  }, [region, settings]);

  if (!region) return <NotFound />;

  return (
    <PageTransition>
      <Seo
        title={`${region.name} | Destinations`}
        description={truncateMeta(region.summary)}
        path={`/destinations/region/${region.slug}`}
        jsonLd={jsonLd}
      />
      <Navbar />
      <main id="main-content">
        <section className="relative pt-36 sm:pt-44 md:pt-52 pb-16 sm:pb-20 bg-primary text-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent mb-4">Explore by region</p>
              <h1 className="text-4xl sm:text-6xl text-display mb-6">{region.name}</h1>
              <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed">{region.summary}</p>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-[#f3eee4] border-b border-[#c9a227]/30">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl space-y-5 text-muted-foreground font-sans leading-relaxed">
            {region.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="font-serif text-3xl text-primary mb-8">Places in this region</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {places.map((destination, index) => (
                <ScrollReveal key={destination.slug} delay={index * 0.04}>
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
                        <ArrowRight size={14} />
                      </span>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/contact">
                <span className="inline-flex items-center gap-3 bg-[#c9a227] text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-primary hover:text-[#f3eee4] transition-colors">
                  Plan a {region.name} journey
                  <ArrowRight size={16} />
                </span>
              </Link>
              <Link href="/destinations">
                <span className="inline-flex items-center gap-3 border border-primary/20 text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
                  All destinations
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <WhatsAppCTA />
      <Footer />
    </PageTransition>
  );
}
