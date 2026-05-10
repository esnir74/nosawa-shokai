import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { services } from "@/data/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return {
    title: service ? `${service.title} | 株式会社野佐和商会` : "業務内容 | 株式会社野佐和商会",
    description: service?.excerpt,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHero title={service.title} en={service.en} image={service.image} breadcrumb={`業務内容 > ${service.title}`} />
      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <div className="grid md:grid-cols-[1fr_360px] gap-14 items-start">
            <FadeUp>
              <p className="font-display text-xs uppercase tracking-[0.3em] text-accent mb-4">{service.en}</p>
              <h1 className="font-serif text-3xl text-ink mb-8">{service.title}</h1>
              <p className="text-muted leading-loose text-sm mb-8">{service.excerpt}</p>
              <p className="text-muted leading-loose text-sm">
                ご相談・お見積り無料。小さな作業やご相談のみでも喜んで承っておりますので、お気軽にお問い合わせください。
              </p>
              <div className="mt-10">
                <Link href="/service" className="text-sm text-water hover:text-accent transition-colors">
                  業務内容一覧へ戻る
                </Link>
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={service.image} alt={service.title} fill className="object-cover" />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
