"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Clock, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { FadeUp, FadeIn } from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { newsPosts, services, siteConfig, works } from "@/data/site";

function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-end overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image src="/images/34318907_m.jpg" alt="防水工事" fill className="object-cover" priority />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-soot/55 via-soot/35 to-soot/80" />
      <div className="relative max-w-content mx-auto px-6 pb-20 w-full">
        <div className="max-w-2xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-display text-xs uppercase tracking-[0.3em] text-accent mb-4"
        >
          Waterproofing and Painting
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl md:text-6xl text-white leading-tight mb-6 drop-shadow-[0_3px_18px_rgba(0,0,0,0.55)]"
        >
          建物を水分から守ります
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-white/90 text-sm md:text-base max-w-xl leading-loose mb-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
        >
          株式会社野佐和商会は大阪府吹田市の防水工事・塗装工事会社です。
          吹田市や近隣の豊中市を中心に、関西圏の防水工事・塗装工事・雨漏り補修を承っています。
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 bg-white text-water px-7 py-3 text-sm font-medium hover:bg-accent hover:text-white transition-all"
          >
            お問い合わせ
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/service"
            className="inline-flex items-center justify-center gap-2 bg-water text-white px-7 py-3 text-sm hover:bg-accent transition-all"
          >
            業務内容を見る
          </Link>
        </motion.div>
        </div>
      </div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.25em] text-white/50">Scroll</span>
        <ChevronDown size={14} className="text-white/50" />
      </motion.div>
    </section>
  );
}

function NewsSection() {
  return (
    <section className="bg-white py-12 border-b border-line">
      <div className="max-w-content mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <p className="font-display text-xs uppercase tracking-widest text-muted">News</p>
          <Link href="/news" className="font-display text-xs uppercase tracking-widest text-accent hover:underline">
            View More
          </Link>
        </div>
        <div className="divide-y divide-line">
          {newsPosts.map((post) => (
            <Link key={post.slug} href={`/news/${post.slug}`} className="group flex items-center gap-6 py-4 hover:text-accent transition-colors">
              <time className="font-display text-xs text-muted shrink-0">{post.date.replace(/-/g, "/")}</time>
              <span className="text-[11px] border border-copper/40 text-copper px-2 py-0.5 shrink-0">{post.category}</span>
              <span className="text-sm group-hover:translate-x-1 transition-transform truncate">{post.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-24 bg-base">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <SectionTitle en="About Us" ja={"吹田市を中心に\n関西全域でお伺い"} />
            <p className="text-muted leading-loose text-sm mb-6">
              当社は大阪府吹田市を中心に、関西全域で雨漏り補修や防水工事をメインに、塗装工事なども行っています。
            </p>
            <p className="text-muted leading-loose text-sm mb-8">
              戸建住宅はもちろんのこと、マンションや店舗、大型施設とどんな建物でも対応可能です。
              小さな作業やご相談のみでも喜んで承っておりますので、お気軽にお問い合わせください。
            </p>
            <Link href="/information" className="group inline-flex items-center gap-2 text-sm text-water font-medium hover:text-accent transition-colors">
              会社概要を見る
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeUp>
          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/24462706_s.jpg" alt="施工現場" fill className="object-cover" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function StrengthsSection() {
  const strengths = [
    {
      icon: Clock,
      title: "スピーディーな対応",
      body: "当社はお問い合わせをいただいてから、スピーディーな対応を心がけております。",
    },
    {
      icon: ShieldCheck,
      title: "迅速・丁寧な施工",
      body: "品質の高い工事を迅速・丁寧にご提供いたします。",
    },
    {
      icon: Wrench,
      title: "この道30年以上",
      body: "当社の代表はこの道30年以上の豊富な経験と、確かな実績があります。",
    },
    {
      icon: MapPin,
      title: "関西全域で対応",
      body: "大阪府吹田市を中心に関西全域で対応しています。",
    },
  ];

  return (
    <section className="py-24 bg-linen">
      <div className="max-w-content mx-auto px-6">
        <FadeUp>
          <SectionTitle en="Reasons" ja="選ばれる理由" />
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
          {strengths.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.1}>
              <div className="bg-white p-8 h-full hover:-translate-y-1 transition-transform group">
                <div className="w-10 h-10 flex items-center justify-center border border-accent/30 mb-5 group-hover:border-accent transition-colors">
                  <s.icon size={18} className="text-accent" />
                </div>
                <h3 className="font-serif text-base text-ink mb-3">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceSection() {
  return (
    <section className="py-24 bg-soot">
      <div className="max-w-content mx-auto px-6">
        <FadeUp>
          <SectionTitle en="Services" ja="業務内容" light />
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.slice(0, 6).map((service, i) => (
            <FadeUp key={service.slug} delay={i * 0.05}>
              <Link href={`/service/${service.slug}`} className="group block relative aspect-[4/3] overflow-hidden">
                <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-soot/55 group-hover:bg-soot/40 transition-colors" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <p className="font-display text-[10px] uppercase tracking-widest text-accent mb-2">{service.en}</p>
                  <h3 className="font-serif text-xl text-white">{service.title}</h3>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/service" className="group inline-flex items-center gap-2 bg-white text-water px-8 py-3 text-sm hover:bg-accent hover:text-white transition-all">
            業務内容を詳しく見る
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WorksSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-content mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <FadeUp>
            <SectionTitle en="Works" ja="施工事例" />
          </FadeUp>
          <Link href="/jisseki" className="hidden md:flex items-center gap-1 text-xs text-accent font-display uppercase tracking-widest hover:underline">
            一覧を見る
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {works.slice(0, 4).map((work, i) => (
            <FadeUp key={work.slug} delay={i * 0.1}>
              <Link href={`/jisseki/${work.slug}`} className="group block">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={work.image} alt={work.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="pt-3 pb-1">
                  <p className="font-display text-[10px] uppercase tracking-widest text-accent mb-1">{work.tag}</p>
                  <h3 className="text-sm text-ink font-medium">{work.title}</h3>
                  <p className="text-xs text-muted mt-1">{work.date.replace(/-/g, "/")}</p>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanySection() {
  return (
    <section className="py-24 bg-linen">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <FadeUp>
            <SectionTitle en="Company" ja="会社概要" />
            <div>
              {[
                { label: "会社名", value: siteConfig.name },
                { label: "所在地", value: siteConfig.address },
                { label: "TEL", value: siteConfig.tel },
                { label: "業務内容", value: "雨漏り補修 / 防水工事 / 外壁改修・補修工事 / 外壁塗装・屋根塗装 / シーリング工事 / 外構工事・エクステリア / 建設資材販売" },
                { label: "対応エリア", value: siteConfig.area },
              ].map((row) => (
                <div key={row.label} className="flex gap-6 py-3 border-b border-line text-sm">
                  <dt className="w-24 shrink-0 text-muted font-display text-xs">{row.label}</dt>
                  <dd className="text-ink">{row.value}</dd>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/information" className="group inline-flex items-center gap-2 text-sm text-water font-medium hover:text-accent transition-colors">
                会社概要を見る
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeUp>
          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/34081256_s.jpg" alt="施工現場" fill className="object-cover" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <NewsSection />
      <AboutSection />
      <StrengthsSection />
      <ServiceSection />
      <WorksSection />
      <CompanySection />
      <Cta />
    </>
  );
}
