import { useState } from 'react';
import ArticleDetails from '../components/ArticleDetails';
import ArticlePreview from '../components/ArticlePreview';
import SectionHeading from '../components/SectionHeading';
import { ARTICLES_DATA } from '../data/articles';

export default function Insights() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section
      id="insights"
      className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]"
    >
      <div className="container-logistics space-y-10">
        <SectionHeading
          eyebrow="Logistics Insights"
          title="Understanding the Business of Movement."
          description="Explore short educational briefs covering freight models, vehicle selection, warehousing, shipment preparation and supply chain coordination."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARTICLES_DATA.map((article, idx) => (
            <div
              key={article.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 4) * 50, 150)}
              className="flex"
            >
              <ArticlePreview article={article} onOpen={setActiveArticle} />
            </div>
          ))}
        </div>
      </div>

      <ArticleDetails
        article={activeArticle}
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
}
