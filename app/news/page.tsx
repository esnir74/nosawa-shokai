import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { newsPosts, works } from "@/data/site";

export const metadata = {
  title: "お知らせ | 株式会社野佐和商会",
  description: "株式会社野佐和商会のお知らせ。施工の事例やお客様へのお知らせを更新しています。",
};

export default function NewsPage() {
  const items = [...newsPosts, ...works.slice(0, 5)];

  return (
    <>
      <PageHero title="お知らせ" en="News" image="/images/5050292_s.jpg" breadcrumb="お知らせ" />
      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <SectionTitle en="Information" ja="お知らせ" />
          </FadeUp>
          <div className="divide-y divide-line border-y border-line">
            {items.map((item, i) => (
              <FadeUp key={`${item.slug}-${i}`} delay={i * 0.03}>
                <Link href={"category" in item ? `/news/${item.slug}` : `/jisseki/${item.slug}`} className="grid md:grid-cols-[140px_140px_1fr] gap-4 py-5 text-sm hover:text-accent transition-colors">
                  <time className="font-display text-xs text-muted">{item.date.replace(/-/g, "/")}</time>
                  <span className="text-[11px] text-copper">{("category" in item ? item.category : item.tag)}</span>
                  <span>{item.title}</span>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
