import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return {
    title: t("correlationDiagram"),
    description: t("correlationDiagramDescription"),
    alternates: { canonical: "/diagram" },
  };
}

export default function Diagram() {
  return <Content />;
}
