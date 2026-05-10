import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { works } from "@/data/site";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.title} | 株式会社野佐和商会`,
    description: work.description,
  };
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const others = works.filter((w) => w.slug !== work.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={work.title}
        en={work.tag}
        image={work.image}
        breadcrumb={`施工事例 > ${work.title}`}
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="font-display text-[10px] uppercase tracking-widest border border-accent text-accent px-3 py-1">
                  {work.tag}
                </span>
                <time className="text-xs text-muted font-display">
                  {work.date.replace(/-/g, "/")}
                </time>
                <span className="text-xs text-muted">{work.location}</span>
              </div>
              <h1 className="font-serif text-3xl text-ink mb-8">{work.title}</h1>
              <div className="relative aspect-video mb-8 overflow-hidden">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-muted leading-loose text-sm">{work.description}</p>
            </div>
          </FadeUp>

          {others.length > 0 && (
            <div className="mt-16 pt-12 border-t border-line">
              <p className="font-display text-xs uppercase tracking-widest text-muted mb-8">
                Other Works
              </p>
              <div className="grid sm:grid-cols-3 gap-6">
                {others.map((w) => (
                  <Link key={w.slug} href={`/jisseki/${w.slug}`}>
                    <div className="group overflow-hidden">
                      <div className="relative aspect-video overflow-hidden mb-3">
                        <Image
                          src={w.image}
                          alt={w.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <h3 className="text-sm text-ink group-hover:text-accent transition-colors">
                        {w.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12">
            <Link
              href="/jisseki"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
            >
              <ArrowLeft size={14} />
              施工事例一覧に戻る
            </Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
