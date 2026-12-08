import { Link } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import PageTransition from "@/components/ui/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Seo from "@/components/seo/Seo";
import SeoImage from "@/components/seo/SeoImage";
import { useSite } from "@/context/SiteContext";
import { breadcrumbJsonLd, formatPostDate, graphJsonLd, organizationJsonLd, pageMeta } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";

export default function Inspiration() {
  const { posts, settings, inspirationLinks, inspirationMonths } = useSite();
  const jsonLd = useMemo(
    () =>
      graphJsonLd(
        organizationJsonLd(settings),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Inspiration", path: "/inspiration" },
        ]),
      ),
    [settings],
  );

  const guideLinks = inspirationLinks.filter(
    (link) => link.href.startsWith("/inspiration/") || link.href === "/tours" || link.href === "/gallery",
  );

  return (
    <PageTransition>
      <Seo
        title={pageMeta.inspiration.title}
        description={pageMeta.inspiration.description}
        path={pageMeta.inspiration.path}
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
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(5rem,14vw,14rem)] font-serif tracking-widest text-white opacity-[0.04] whitespace-nowrap pointer-events-none z-0">
            INSPIRATION
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl sm:text-6xl md:text-8xl text-display mb-6 sm:mb-8">Inspiration</h1>
                <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
                  <div className="h-px w-12 sm:w-24 bg-accent" />
                  <div className="w-3 h-3 rotate-45 bg-accent" />
                  <div className="h-px w-12 sm:w-24 bg-accent" />
                </div>
                <p className="text-base sm:text-xl text-white/80 font-sans leading-relaxed text-balance">
                  Stories, season guides, and trip ideas for gorilla trekking and wildlife travel in Rwanda.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-10 sm:py-14 bg-[#f3eee4] border-b border-[#c9a227]/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16">
              <div>
                <h2 className="font-serif italic text-3xl text-primary mb-5">Explore</h2>
                <ul className="space-y-3">
                  {guideLinks.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href}>
                        <span className="group inline-flex items-center gap-2 text-sm text-primary/85 hover:text-[#c9a227] transition-colors cursor-pointer">
                          <span className="h-px w-4 bg-[#c9a227]/70 group-hover:w-6 transition-all" />
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-end justify-between gap-4 mb-5">
                  <h2 className="font-serif italic text-3xl text-primary">Ideas by month</h2>
                  <Link href="/inspiration/when">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c9a227] cursor-pointer hover:text-primary">
                      View all
                    </span>
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                  {inspirationMonths.map((month) => (
                    <Link key={month.slug} href={`/inspiration/when/${month.slug}`}>
                      <span className="text-sm text-primary/80 hover:text-[#c9a227] transition-colors cursor-pointer">
                        {month.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-20 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c9a227] mb-2">From the field</p>
                <h2 className="text-3xl sm:text-4xl font-serif text-primary">Safari stories</h2>
              </div>
            </div>
            {posts.length ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                {posts.map((post, index) => (
                  <ScrollReveal key={post.slug} delay={index * 0.08} direction="scale">
                    <Link href={`/inspiration/${post.slug}`}>
                      <article
                        className={`group bg-card h-auto flex flex-col hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500 relative cursor-pointer overflow-hidden ${
                          index === 0 ? "md:col-span-2 lg:col-span-3 md:grid md:grid-cols-2 md:min-h-[420px]" : ""
                        }`}
                      >
                        <div className={`relative overflow-hidden ${index === 0 ? "h-64 sm:h-80 md:h-full" : "h-56 sm:h-64"}`}>
                          <SeoImage
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-[1.05]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-70" />
                          <div className="absolute bottom-4 left-4 bg-accent text-primary text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1.5">
                            {post.category}
                          </div>
                        </div>
                        <div className={`p-6 sm:p-8 flex flex-col flex-grow ${index === 0 ? "md:justify-center md:p-12" : ""}`}>
                          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                            {formatPostDate(post.publishedAt) || "Inspiration"}
                          </p>
                          <h2
                            className={`font-serif text-primary mb-3 group-hover:text-accent transition-colors text-balance ${
                              index === 0 ? "text-3xl sm:text-5xl" : "text-2xl"
                            }`}
                          >
                            {post.title}
                          </h2>
                          <p
                            className={`text-muted-foreground font-sans mb-6 flex-grow ${
                              index === 0 ? "text-base line-clamp-4" : "text-sm line-clamp-3"
                            }`}
                          >
                            {post.excerpt}
                          </p>
                          <div className="mt-auto flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                            <span>Read the story</span>
                            <span className="h-px flex-1 max-w-12 bg-accent" />
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </article>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground font-sans">Stories will appear here soon.</p>
            )}
          </div>
        </section>
      </main>
      <WhatsAppCTA />
      <Footer />
    </PageTransition>
  );
}
