import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { services } from "@/data/site";

export const metadata = {
  title: "業務内容 | 株式会社野佐和商会",
  description:
    "株式会社野佐和商会の業務内容。雨漏り補修、防水工事、外壁改修・補修工事、外壁塗装・屋根塗装、シーリング工事、外構工事・エクステリア、建設資材販売。",
};

export default function ServicePage() {
  return (
    <>
      <PageHero title="業務内容" en="Services" image="/images/22875445_s.jpg" breadcrumb="業務内容" />
      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <div className="max-w-3xl mb-14">
              <SectionTitle en="Our Services" ja="建物を水分から守る工事" />
              <p className="text-muted leading-loose text-sm">
                雨漏り補修や防水工事、外壁改修、塗装工事といった建物を水分から守る工事を行っています。
                建物のことでお困りの方はお気軽にご相談ください。
              </p>
            </div>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <FadeUp key={service.slug} delay={i * 0.05}>
                <Link href={`/service/${service.slug}`} className="group block border border-line bg-white hover:-translate-y-1 transition-transform">
                  <div className="relative aspect-video overflow-hidden">
                    <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <p className="font-display text-[10px] uppercase tracking-widest text-accent mb-2">{service.en}</p>
                    <h2 className="font-serif text-xl text-ink mb-3">{service.title}</h2>
                    <p className="text-sm text-muted leading-relaxed">{service.excerpt}</p>
                  </div>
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
