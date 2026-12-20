import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Loader2 } from 'lucide-react';
import { useBlogs } from '../context/DataContext';
import MarkdownRenderer from '../components/MarkdownRenderer';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { blogs, loading } = useBlogs();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    if (!loading && blogs.length > 0) {
      const foundPost = blogs.find((b) => b.slug === slug);
      setPost(foundPost || null);
    }
  }, [slug, blogs, loading]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[60vh] py-16 flex flex-col justify-center items-center bg-slate-50 px-6 text-center">
        <h1 className="text-3xl font-display font-bold text-navy-800 mb-3">Article Not Found</h1>
        <p className="text-slate-600 mb-6 text-sm">The article you're looking for doesn't exist or has been removed.</p>
        <Link to="/blog" className="px-6 py-3 rounded-lg bg-brand-blue text-white font-semibold text-sm hover:bg-brand-blue-hover transition-colors">
          Back to Insights
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-10 md:pt-14 pb-20">
      <article className="max-w-4xl mx-auto px-6">
        <Link to="/blog" className="inline-flex items-center text-sm text-brand-blue font-semibold hover:underline mb-6">
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to all insights
        </Link>

        <header className="mb-8">
          {post.category && (
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-blue mb-2">
              {post.category}
            </span>
          )}
          <h1 className="text-3xl md:text-5xl font-display font-bold text-navy-800 leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center text-slate-500 text-xs sm:text-sm">
            <Calendar className="w-4 h-4 mr-2" />
            {new Date(post.created_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
        </header>

        {post.image_url && (
          <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden mb-10 bg-slate-200 border border-slate-200">
            <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-2xs">
          <MarkdownRenderer content={post.content} />
        </div>
      </article>
    </div>
  );
}
