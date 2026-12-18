import { Info } from 'lucide-react';
import AccessibleModal from './AccessibleModal';
import Button from './Button';

export default function ArticleDetails({ article, isOpen, onClose }) {
  if (!article) return null;

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      title={article.title}
      subtitle={`${article.code} · ${article.category}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#E9EDF3] border border-[#D8E0EB]">
          <img
            src={article.image}
            alt={article.title}
            width={800}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4 text-base text-[#202A38] leading-relaxed">
          {article.body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="flex items-start gap-2.5 rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] p-3.5 text-xs text-[#566478]">
          <Info className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" />
          <span>
            Educational demonstration article — general logistics concepts only, not regulatory
            or commercial rate advice.
          </span>
        </div>

        <div className="flex justify-end">
          <Button variant="secondary" icon={null} onClick={onClose}>
            Close Article
          </Button>
        </div>
      </div>
    </AccessibleModal>
  );
}
