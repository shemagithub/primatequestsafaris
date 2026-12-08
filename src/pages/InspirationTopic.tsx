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
import { getInspirationTopic } from "@/data/inspiration";
import { breadcrumbJsonLd, graphJsonLd, organizationJsonLd, truncateMeta } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

export default function InspirationTopic() {
  const [, params] = useRoute("/inspiration/:slug");
  const slug = params?.slug || "";
  const { posts, settings, inspirationTopics, inspirationLinks, inspirationMonths } = useSite();
  const topic = getInspirationTopic(slug, inspirationTopics);

  const related = useMemo(() => {
    if (!topic?.relatedPostSlugs?.length) return [];
    return posts.filter((post) => topic.relatedPostSlugs?.includes(post.slug));
  }, [posts, topic]);

  const moreGuides = useMemo(
    () =>
      inspirationLinks.filter(
        (link) =>
          link.href.startsWith("/inspiration/") &&
          !link.href.endsWith(slug) &&
          link.href !== "/inspiration",
      ).slice(0, 4),
    [inspirationLinks, slug],
  );

  const jsonLd = useMemo(() => {
    if (!topic) return undefined;
    return graphJsonLd(
      organizationJsonLd(settings),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Inspiration", path: "/inspiration" },
        { name: topic.title, path: `/inspiration/${topic.slug}` },
      ]),
    );
  }, [settings, topic]);

  if (!topic) return <NotFound />;

  return (
    <PageTransition>
      <Seo
        title={`${topic.title} | Inspiration`}
        description={truncateMeta(topic.summary)}
        path={`/inspiration/${topic.slug}`}
        jsonLd={jsonLd}
      />
      <Navbar />
      <main id="main-content">
        <section className="relative pt-36 sm:pt-44 md:pt-52 pb-16 sm:pb-20 bg-primary text-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent mb-4">{topic.eyebrow}</p>
              <h1 className="text-4xl sm:text-6xl text-display mb-6">{topic.title}</h1>
              <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed">{topic.summary}</p>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[1.4fr_0.85fr] gap-12 max-w-5xl">
            <div>
              <div className="space-y-6 text-muted-foreground font-sans leading-relaxed text-[1.05rem]">
                {topic.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <Link href={topic.ctaHref}>
                <div className="mt-10 inline-flex items-center gap-3 bg-[#c9a227] text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-primary hover:text-[#f3eee4] transition-colors">
                  {topic.ctaLabel}
                  <ArrowRight size={16} />
                </div>
              </Link>

              {related.length ? (
                <div className="mt-16 pt-10 border-t border-border">
                  <h2 className="font-serif text-2xl text-primary mb-6">Related stories</h2>
                  <ul className="space-y-4">
                    {related.map((post) => (
                      <li key={post.slug}>
                        <Link href={`/inspiration/${post.slug}`}>
                          <span className="text-primary hover:text-[#c9a227] transition-colors cursor-pointer font-sans">
                            {post.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <aside className="space-y-8">
              {moreGuides.length ? (
                <div className="border border-[#c9a227]/35 bg-[#f7f1e4]/55 p-6">
                  <h2 className="font-serif italic text-2xl text-primary mb-4">More guides</h2>
                  <ul className="space-y-3">
                    {moreGuides.map((link) => (
                      <li key={link.href + link.label}>
                        <Link href={link.href}>
                          <span className="text-sm text-primary/85 hover:text-[#c9a227] transition-colors cursor-pointer">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="border border-border p-6">
                <h2 className="font-serif italic text-2xl text-primary mb-4">Ideas by month</h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {inspirationMonths.map((month) => (
                    <Link key={month.slug} href={`/inspiration/when/${month.slug}`}>
                      <span className="text-sm text-primary/80 hover:text-[#c9a227] transition-colors cursor-pointer">
                        {month.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="container mx-auto px-4 md:px-6 max-w-5xl mt-12">
            <Link href="/inspiration">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-primary/70 hover:text-[#c9a227] cursor-pointer">
                ← Back to Inspiration
              </span>
            </Link>
          </div>
        </section>
      </main>
      <WhatsAppCTA />
      <Footer />
    </PageTransition>
  );
}
