import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";

interface CtaProps {
  message?: string;
}

export default function Cta({ message = "小さな作業やご相談のみでも承っております。" }: CtaProps) {
  return (
    <section className="bg-water py-20 px-6">
      <div className="max-w-content mx-auto text-center">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-accent mb-4">
          Contact
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
          {message}
        </h2>
        <p className="text-white/70 text-sm mb-10">
          ご相談・お見積り無料。お急ぎの方はお電話でお問い合わせください。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-white text-water px-8 py-3 text-sm font-medium hover:bg-accent hover:text-white transition-all"
          >
            お問い合わせはこちら
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
          <a
            href={`tel:${siteConfig.tel}`}
            className="inline-flex items-center gap-2 border border-white/50 text-white px-8 py-3 text-sm font-medium hover:bg-white/10 transition-all"
          >
            {siteConfig.tel}
          </a>
        </div>
      </div>
    </section>
  );
}
