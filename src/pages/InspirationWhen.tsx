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
import { getInspirationMonth, monthHubSummary } from "@/data/inspiration";
import { breadcrumbJsonLd, graphJsonLd, organizationJsonLd, truncateMeta } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

function MonthHub() {
  const { settings, inspirationMonths } = useSite();
  const jsonLd = useMemo(
    () =>
      graphJsonLd(
        organizationJsonLd(settings),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Inspiration", path: "/inspiration" },
          { name: "Ideas by month", path: "/inspiration/when" },
        ]),
      ),
    [settings],
  );

  return (
    <PageTransition>
      <Seo
        title="Ideas by Month | Rwanda Safari Inspiration"
        description={truncateMeta(monthHubSummary)}
        path="/inspiration/when"
        jsonLd={jsonLd}
      />
      <Navbar />
      <main id="main-content">
        <section className="relative pt-36 sm:pt-44 md:pt-52 pb-16 sm:pb-20 bg-primary text-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl text-center">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent mb-4">Inspiration</p>
              <h1 className="text-4xl sm:text-6xl text-display mb-6">Ideas by month</h1>
              <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed">{monthHubSummary}</p>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {inspirationMonths.map((month, index) => (
                <ScrollReveal key={month.slug} delay={index * 0.04}>
                  <Link href={`/inspiration/when/${month.slug}`}>
                    <article className="group h-full border border-[#c9a227]/35 bg-[#f7f1e4]/60 p-6 sm:p-7 hover:border-[#c9a227] hover:bg-[#f3eee4] transition-colors cursor-pointer">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c9a227] mb-2">
                        {month.climate}
                      </p>
                      <h2 className="font-serif text-2xl text-primary mb-3 group-hover:text-[#c9a227] transition-colors">
                        {month.name}
                      </h2>
                      <p className="text-sm text-muted-foreground font-sans line-clamp-3 mb-5">{month.summary}</p>
                      <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                        Explore {month.name}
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

function MonthDetail({ slug }: { slug: string }) {
  const { settings, inspirationMonths } = useSite();
  const month = getInspirationMonth(slug, inspirationMonths);
  const jsonLd = useMemo(() => {
    if (!month) return undefined;
    return graphJsonLd(
      organizationJsonLd(settings),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Inspiration", path: "/inspiration" },
        { name: "Ideas by month", path: "/inspiration/when" },
        { name: month.name, path: `/inspiration/when/${month.slug}` },
      ]),
    );
  }, [month, settings]);

  if (!month) return <NotFound />;

  return (
    <PageTransition>
      <Seo
        title={`${month.name} in Rwanda | Safari Inspiration`}
        description={truncateMeta(month.summary)}
        path={`/inspiration/when/${month.slug}`}
        jsonLd={jsonLd}
      />
      <Navbar />
      <main id="main-content">
        <section className="relative pt-36 sm:pt-44 md:pt-52 pb-16 sm:pb-20 bg-primary text-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent mb-4">Ideas by month</p>
              <h1 className="text-4xl sm:text-6xl text-display mb-4">{month.name} in Rwanda</h1>
              <p className="text-sm text-white/60 font-sans mb-6">{month.climate}</p>
              <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed">{month.summary}</p>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="font-serif italic text-3xl text-primary mb-5">Highlights</h2>
              <ul className="space-y-3">
                {month.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted-foreground font-sans">
                    <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#c9a227] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-serif italic text-3xl text-primary mb-5">Best for</h2>
              <ul className="space-y-3">
                {month.bestFor.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted-foreground font-sans">
                    <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#c9a227] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="container mx-auto px-4 md:px-6 max-w-4xl mt-12 flex flex-wrap gap-4">
            <Link href="/contact">
              <div className="inline-flex items-center gap-3 bg-[#c9a227] text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-primary hover:text-[#f3eee4] transition-colors">
                Plan a {month.name} safari
                <ArrowRight size={16} />
              </div>
            </Link>
            <Link href="/inspiration/when">
              <div className="inline-flex items-center gap-3 border border-primary/20 text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
                All months
              </div>
            </Link>
          </div>
        </section>
      </main>
      <WhatsAppCTA />
      <Footer />
    </PageTransition>
  );
}

export default function InspirationWhen() {
  const [, monthParams] = useRoute("/inspiration/when/:month");
  if (monthParams?.month) return <MonthDetail slug={monthParams.month} />;
  return <MonthHub />;
}
