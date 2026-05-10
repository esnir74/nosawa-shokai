import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { newsPosts } from "@/data/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = newsPosts.find((item) => item.slug === slug);
  return {
    title: post ? `${post.title} | 株式会社野佐和商会` : "お知らせ | 株式会社野佐和商会",
    description: post?.excerpt,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = newsPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero title={post.title} en="News" image={post.image} breadcrumb={`お知らせ > ${post.title}`} />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <article className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <time className="text-xs text-muted font-display">
                  {post.date.replace(/-/g, "/")}
                </time>
                <span className="font-display text-[10px] uppercase tracking-widest border border-accent text-accent px-3 py-1">
                  {post.category}
                </span>
              </div>
              <h1 className="font-serif text-3xl text-ink mb-8">{post.title}</h1>
              <div className="relative aspect-video mb-8 overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover" />
              </div>
              <p className="text-muted leading-loose text-sm whitespace-pre-line">{post.body}</p>
            </article>
          </FadeUp>

          <div className="mt-12">
            <Link href="/news" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors">
              <ArrowLeft size={14} />
              お知らせ一覧に戻る
            </Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
