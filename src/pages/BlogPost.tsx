import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, Loader2 } from "lucide-react";
import { useBlogs } from "../context/DataContext";
import MarkdownRenderer from "../components/MarkdownRenderer";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { blogs, loading } = useBlogs();
  const [post, setPost] = useState<(typeof blogs)[number] | null>(null);

  useEffect(() => {
    if (!loading && blogs.length > 0) {
      setPost(blogs.find((b) => b.slug === slug) || null);
    }
  }, [slug, blogs, loading]);

  if (loading) {
    return (
      <div className="py-28 flex justify-center items-center bg-white">
        <Loader2 className="w-7 h-7 animate-spin text-brand-crimson" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-28 px-6 text-center bg-white">
        <h1 className="text-3xl font-display font-normal text-ink-900 mb-3">
          Article not found
        </h1>
        <p className="text-sm text-ink-500 mb-7">
          The article you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center px-6 py-3 rounded-full bg-brand-crimson text-white text-sm font-medium"
        >
          Back to Insights
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-14 md:py-20">
      <SeoHead
        title={post.title}
        description={post.content.replace(/^[#*>\-\s]+/gm, "").slice(0, 155)}
        path={`/blog/${post.slug}`}
        type="article"
        image={post.image_url || undefined}
      />

      <article className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-700 hover:text-brand-crimson transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all insights
          </Link>

          <header className="mb-10 space-y-4">
            {post.category && (
              <span className="text-xs font-medium text-brand-crimson block">
                {post.category}
              </span>
            )}
            <h1 className="text-3xl sm:text-5xl font-display font-normal text-ink-900 leading-[1.12] tracking-[-0.025em]">
              {post.title}
            </h1>
            <div className="flex items-center text-ink-500 text-xs gap-2">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </header>

          {post.image_url && (
            <div className="w-full aspect-[16/9] rounded-[28px] overflow-hidden mb-10 bg-surface-neutral">
              <img
                src={post.image_url}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <MarkdownRenderer content={post.content} />
        </motion.div>
      </article>
    </div>
  );
}
