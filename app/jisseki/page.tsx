import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { works } from "@/data/site";

export const metadata = {
  title: "施工事例 | 株式会社野佐和商会",
  description:
    "株式会社野佐和商会の施工事例。施工の事例やお客様へのお知らせを更新しています。",
};

export default function JissekiPage() {
  return (
    <>
      <PageHero
        title="施工事例"
        en="Works"
        image="/images/22875445_s.jpg"
        breadcrumb="施工事例"
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <SectionTitle en="Case Studies" ja="施工実績" />
          </FadeUp>

          <div className="grid sm:grid-cols-2 gap-8">
            {works.map((work, i) => (
              <FadeUp key={work.slug} delay={i * 0.1}>
                <Link href={`/jisseki/${work.slug}`}>
                  <article className="group overflow-hidden border border-line hover:-translate-y-1 transition-transform">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={work.image}
                        alt={work.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-soot/80 text-accent font-display text-[10px] uppercase tracking-widest px-3 py-1">
                          {work.tag}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-muted font-display mb-1">
                        {work.date.replace(/-/g, "/")}　{work.location}
                      </p>
                      <h2 className="font-serif text-lg text-ink group-hover:text-accent transition-colors">
                        {work.title}
                      </h2>
                      <p className="text-sm text-muted mt-2">{work.description}</p>
                    </div>
                  </article>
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
