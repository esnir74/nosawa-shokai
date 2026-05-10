import Image from "next/image";

interface PageHeroProps {
  title: string;
  en: string;
  image: string;
  breadcrumb?: string;
}

export default function PageHero({ title, en, image, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-soot/35 via-soot/45 to-soot/75" />
      <div className="relative max-w-content mx-auto px-6 pb-10 w-full">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-accent mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
          {en}
        </p>
        <h1 className="font-serif text-3xl md:text-4xl text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)]">{title}</h1>
        {breadcrumb && (
          <p className="text-white/70 text-xs mt-2 font-display drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
            HOME &gt; {breadcrumb}
          </p>
        )}
      </div>
    </section>
  );
}
