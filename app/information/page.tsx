import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp, FadeIn } from "@/components/FadeIn";
import { companyInfo, siteConfig } from "@/data/site";

export const metadata = {
  title: "会社概要 | 株式会社野佐和商会",
  description:
    "株式会社野佐和商会の会社概要。会社名、代表取締役、電話番号、住所、営業時間、業務内容、所有資格、対応エリア。",
};

export default function InformationPage() {
  return (
    <>
      <PageHero title="会社概要" en="Company" image="/images/5050292_s.jpg" breadcrumb="会社概要" />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <FadeUp>
              <SectionTitle en="Greeting" ja="ごあいさつ" />
              <p className="text-muted leading-loose text-sm mb-5">
                当社のホームページをご覧いただき、誠にありがとうございます。
              </p>
              <p className="text-muted leading-loose text-sm mb-5">
                当社の代表はこの道30年以上の豊富な経験と、確かな実績があります。
              </p>
              <p className="text-muted leading-loose text-sm">
                これまでの経験から、お客様目線でのご提案には自信あり。
                どうすればお客様にお喜びいただけるかを常に考え、必ずご満足のいく施工をお届けいたします。
              </p>
            </FadeUp>

            <FadeIn delay={0.2}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/images/34203534_s.jpg" alt="施工現場" fill className="object-cover" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-linen">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <SectionTitle en="Company Info" ja="会社概要" />
            <dl className="divide-y divide-line bg-white border border-line">
              {companyInfo.map((row) => (
                <div key={row.label} className="grid md:grid-cols-[180px_1fr] gap-4 px-6 py-4 text-sm">
                  <dt className="text-muted font-display text-xs pt-0.5">{row.label}</dt>
                  <dd className="text-ink leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <p className="font-display text-xs uppercase tracking-widest text-accent mb-3">Access</p>
            <h2 className="font-serif text-2xl text-ink mb-6">大阪府吹田市を中心に関西全域で対応しています。</h2>
            <address className="not-italic text-sm text-muted leading-loose">{siteConfig.address}</address>
          </FadeUp>
        </div>
      </section>

      <Cta />
    </>
  );
}
