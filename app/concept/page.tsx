import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp, FadeIn } from "@/components/FadeIn";

export const metadata = {
  title: "選ばれる理由 | 株式会社野佐和商会",
  description: "株式会社野佐和商会のこだわり。お客様第一に、満足度の高い施工をお届けします。",
};

export default function ConceptPage() {
  return (
    <>
      <PageHero title="選ばれる理由" en="Concept" image="/images/34081256_s.jpg" breadcrumb="選ばれる理由" />
      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <SectionTitle en="Policy" ja={"お客様第一に、\n満足度の高い施工をお届け"} />
              <p className="text-muted leading-loose text-sm mb-5">
                当社はお問い合わせをいただいてから、スピーディーな対応を心がけております。
              </p>
              <p className="text-muted leading-loose text-sm mb-5">
                品質の高い工事を迅速・丁寧にご提供いたします。
              </p>
              <p className="text-muted leading-loose text-sm">
                これまでの経験から、お客様目線でのご提案には自信あり。どうすればお客様にお喜びいただけるかを常に考え、必ずご満足のいく施工をお届けいたします。
              </p>
            </FadeUp>
            <FadeIn delay={0.2}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/images/22875445_s.jpg" alt="防水工事" fill className="object-cover" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
