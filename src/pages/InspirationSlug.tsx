import { useRoute } from "wouter";
import { getInspirationTopic } from "@/data/inspiration";
import InspirationTopic from "@/pages/InspirationTopic";
import BlogPost from "@/pages/BlogPost";
import NotFound from "@/pages/not-found";
import { useSite } from "@/context/SiteContext";

const RESERVED = new Set(["when"]);

export default function InspirationSlug() {
  const [, params] = useRoute("/inspiration/:slug");
  const slug = (params?.slug || "").toLowerCase();
  const { posts, inspirationTopics } = useSite();

  if (!slug || RESERVED.has(slug)) return <NotFound />;
  if (getInspirationTopic(slug, inspirationTopics)) return <InspirationTopic />;
  if (posts.some((post) => post.slug === slug || post.id === slug)) return <BlogPost />;
  return <NotFound />;
}
