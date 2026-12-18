import { ArrowRight } from 'lucide-react';

export default function ArticlePreview({ article, onOpen }) {
  return (
    <article className="rounded-2xl bg-white border border-[#D8E0EB] overflow-hidden flex flex-col justify-between hover:border-[#173D9E] transition-colors">
      <div>
        <div className="aspect-[16/10] w-full bg-[#E9EDF3] overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            width={640}
            height={400}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech uppercase text-[#173D9E] mb-2">
            <span>{article.category}</span>
            <span className="text-[#566478]">{article.readTime}</span>
          </div>
          <h3 className="font-display font-bold text-lg text-[#08152F] leading-snug">
            {article.title}
          </h3>
          <p className="mt-2 text-sm text-[#566478] leading-relaxed">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <button
          type="button"
          onClick={() => onOpen(article)}
          className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#173D9E] hover:text-[#08152F] transition-colors cursor-pointer min-h-[40px]"
        >
          <span>Read Educational Brief</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
