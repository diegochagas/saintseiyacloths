"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import AdBanner from "../components/adbanner";
import Reveal from "../components/taizen/reveal";
import { useLoading } from "../context/loading-content";
import { DiagramEraId, DiagramWork, getDiagramEras, getOriginalManga } from "./diagram-eras";

// Cover of the work; the title next to it already names it, so the image is decorative.
function WorkCover({ work, className = "dg-cover" }: { work: DiagramWork; className?: string }) {
  if (!work.cover) return null;
  return <Image className={className} src={work.cover} width={160} height={230} alt="" />;
}

function WorkCard({ work, color }: { work: DiagramWork; color: string }) {
  const t = useTranslations();

  return (
    <li className="dg-work" style={{ "--dg-color": color } as React.CSSProperties}>
      <span className="dg-relation">{t(work.relation)}</span>
      <Link className="dg-card" href={`/history?q=${work.id}&p=1`}>
        <WorkCover work={work} />
        <span className="min-w-0">
          <span className="dg-media">{t(work.media)}</span>
          <strong className="tz-display block text-base md:text-lg leading-tight uppercase">{t(work.name)}</strong>
          <span className="block text-xs mt-1">
            {work.release || t("unknown")} · {t("schemesCount")}: {work.schemes}
          </span>
        </span>
      </Link>
    </li>
  );
}

function EraBand({ id, color, works }: { id: DiagramEraId; color: string; works: DiagramWork[] }) {
  const t = useTranslations();

  return (
    <Reveal>
      <section className="dg-era" aria-labelledby={id}>
        <div className="dg-era-title">
          <h2 id={id} className="tz-display text-lg md:text-2xl uppercase">
            “{t(id)}”
          </h2>
          <p className="text-xs md:text-sm">{t(`${id}Description`)}</p>
        </div>
        <ul className="dg-works">
          {works.map((work) => (
            <WorkCard key={work.id} work={work} color={color} />
          ))}
        </ul>
      </section>
    </Reveal>
  );
}

function OriginalManga() {
  const t = useTranslations();
  const manga = getOriginalManga();

  return (
    <aside className="dg-original">
      <Link className="dg-original-card" href={`/history?q=${manga.id}&p=1`}>
        <WorkCover work={manga} className="dg-cover-original" />
        <span className="dg-media">{t(manga.media)}</span>
        <strong className="tz-display block text-2xl md:text-3xl uppercase">Saint Seiya</strong>
        <span className="block text-sm mt-1">{t("originalWorkBy")}</span>
        <span className="tz-display block mt-4 text-lg leading-snug">
          {t("sagaSanctuary")}
          <br />
          {t("sagaPoseidon")}
          <br />
          {t("sagaHades")}
        </span>
        <span className="block text-xs mt-4">
          {manga.release} · {t("schemesCount")}: {manga.schemes}
        </span>
      </Link>
    </aside>
  );
}

export default function Content() {
  const t = useTranslations();
  const { setIsLoading } = useLoading();

  useEffect(() => {
    setIsLoading(false);
  }, [setIsLoading]);

  return (
    <div className="dg-sky w-full pt-24 md:pt-40 pb-16 flex flex-col items-center text-white">
      <header className="w-full max-w-6xl px-3 text-center">
        <h1 className="tz-display uppercase text-2xl sm:text-4xl md:text-5xl tz-rise">{t("correlationDiagram")}</h1>
        <p className="tz-serif text-base md:text-lg mt-3 max-w-3xl mx-auto">{t("correlationDiagramDescription")}</p>
      </header>

      <div className="dg-layout w-full max-w-6xl px-3 mt-8" data-testid="correlation-diagram">
        <div className="dg-column-title tz-display">{t("originalManga")}</div>
        <div className="dg-column-title tz-display dg-others-title">{t("otherWorks")}</div>
        <OriginalManga />
        <div className="dg-eras">
          {getDiagramEras().map((era) => (
            <EraBand key={era.id} {...era} />
          ))}
        </div>
      </div>

      <AdBanner dataAdSlot="9118717820" className="mt-10" />
    </div>
  );
}
