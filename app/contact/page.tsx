import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { FadeUp } from "@/components/FadeIn";
import { services, siteConfig } from "@/data/site";

export const metadata = {
  title: "お問い合わせ | 株式会社野佐和商会",
  description:
    "株式会社野佐和商会へのお問い合わせ。お急ぎの方はお電話でお問い合わせください。",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="お問い合わせ" en="Contact" image="/images/24462706_s.jpg" breadcrumb="お問い合わせ" />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <FadeUp>
              <SectionTitle en="Contact Us" ja="お問い合わせ" />
              <p className="text-muted leading-loose text-sm mb-8">
                株式会社野佐和商会へのお問い合わせは、下記のフォームから送信してください。後日担当者よりご連絡いたします。
                なお、お急ぎの方はお電話でお問い合わせくださいますようお願いいたします。
              </p>
              <div className="space-y-8">
                <div className="border-l-2 border-accent pl-6">
                  <p className="text-xs text-muted font-display uppercase tracking-widest mb-2">Phone</p>
                  <a href={`tel:${siteConfig.tel}`} className="text-2xl font-display font-semibold text-water hover:text-accent transition-colors">
                    {siteConfig.tel}
                  </a>
                  <p className="text-xs text-muted mt-1">対応エリア：{siteConfig.area}</p>
                </div>
                <div className="border-l-2 border-line pl-6">
                  <p className="text-xs text-muted font-display uppercase tracking-widest mb-2">Mail</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-ink hover:text-accent transition-colors">
                    {siteConfig.email}
                  </a>
                </div>
                <div className="border-l-2 border-line pl-6">
                  <p className="text-xs text-muted font-display uppercase tracking-widest mb-2">Address</p>
                  <address className="not-italic text-sm text-ink leading-relaxed">{siteConfig.address}</address>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p className="font-display text-xs uppercase tracking-widest text-accent mb-3">Inquiry Form</p>
              <h2 className="font-serif text-2xl text-ink mb-8">メールでのお問い合わせ</h2>
              <form className="space-y-5">
                {["お名前", "ふりがな", "メールアドレス", "メールアドレス（確認用）", "お電話番号"].map((label) => (
                  <div key={label}>
                    <label className="block text-xs text-muted mb-1.5">
                      {label} <span className="text-accent">[必須]</span>
                    </label>
                    <input className="w-full border border-line bg-base px-4 py-3 text-sm text-ink focus:outline-none focus:border-accent transition-colors" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs text-muted mb-1.5">お問い合わせ項目</label>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {services.map((service) => (
                      <label key={service.slug} className="flex items-center gap-2 text-sm text-ink">
                        <input type="checkbox" className="accent-cyan-600" />
                        {service.title}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5">お問い合わせ内容</label>
                  <textarea rows={5} className="w-full border border-line bg-base px-4 py-3 text-sm text-ink focus:outline-none focus:border-accent transition-colors resize-none" />
                </div>
                <button type="submit" className="w-full bg-water text-white py-3 text-sm font-medium hover:bg-accent transition-colors">
                  確認画面へ
                </button>
              </form>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
