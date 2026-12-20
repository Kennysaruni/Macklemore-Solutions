import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, BookOpen, Loader2 } from 'lucide-react';
import { usePlaybooks } from '../context/DataContext';

export default function PlaybookView() {
  const { id } = useParams<{ id: string }>();
  const { playbooks, loading } = usePlaybooks();
  const [playbook, setPlaybook] = useState<any>(null);

  useEffect(() => {
    if (!loading && playbooks.length > 0) {
      const found = playbooks.find((p) => p.id === id);
      setPlaybook(found || null);
    }
  }, [id, playbooks, loading]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
      </div>
    );
  }

  if (!playbook) {
    return (
      <div className="min-h-[60vh] py-16 flex flex-col justify-center items-center bg-slate-50 px-6 text-center">
        <h1 className="text-3xl font-display font-bold text-navy-800 mb-3">Playbook Not Found</h1>
        <p className="text-slate-600 mb-6 text-sm">The AI playbook you're looking for doesn't exist or has been removed.</p>
        <Link to="/playbooks" className="px-6 py-3 rounded-lg bg-brand-blue text-white font-semibold text-sm hover:bg-brand-blue-hover transition-colors">
          Back to Playbooks
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-10 md:pt-14 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <Link to="/playbooks" className="inline-flex items-center text-sm text-brand-blue font-semibold hover:underline mb-6">
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to all playbooks
        </Link>

        <div className="bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3 shrink-0">
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 relative">
                {playbook.image_url ? (
                  <img src={playbook.image_url} alt={playbook.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <BookOpen className="w-16 h-16 opacity-20" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1">
              <span className="inline-block text-xs font-bold tracking-wider uppercase text-brand-blue bg-brand-blue/10 px-2.5 py-1 rounded-md mb-3">
                AI Playbook
              </span>
              <h1 className="text-2xl md:text-4xl font-display font-bold text-navy-800 leading-tight mb-4">
                {playbook.title}
              </h1>

              <div className="text-sm sm:text-base text-slate-600 mb-6 whitespace-pre-wrap leading-relaxed">
                {playbook.description}
              </div>

              {playbook.content && (
                <div className="text-sm sm:text-base text-slate-700 mb-6 whitespace-pre-wrap leading-relaxed">
                  {playbook.content}
                </div>
              )}

              <a
                href={playbook.download_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-brand-blue text-white text-sm font-semibold hover:bg-brand-blue-hover transition-colors shadow-xs"
              >
                <Download className="w-4 h-4 mr-2" /> Download Playbook
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs h-[760px]">
          <iframe src={playbook.download_url} className="w-full h-full border-0" title={playbook.title}>
            <p>
              Your browser does not support iframes. <a href={playbook.download_url}>Download the PDF</a>.
            </p>
          </iframe>
        </div>
      </div>
    </div>
  );
}
