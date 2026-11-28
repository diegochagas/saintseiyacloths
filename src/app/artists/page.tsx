"use client";

import { useState } from "react";
import Table from "../components/table";
import { useTranslations } from "next-intl";
import { usePagedRoute } from "../hooks/use-paged-route";
import { useArtistEdgeTabs, useArtistResults } from "./use-artists-table";

export default function Artists() {
  const t = useTranslations();
  const [errorMessage, setErrorMessage] = useState<string>("");
  const { activeTab, currentPage, handlePageChange, handleTabChange } = usePagedRoute("artists", "1");
  const edgeTabs = useArtistEdgeTabs(setErrorMessage);
  const results = useArtistResults(activeTab, currentPage, setErrorMessage);

  return (
    <Table
      title={t("artists")}
      tabsTitle={t("artist")}
      edgeTabs={edgeTabs}
      activeTab={activeTab}
      handleTabChange={handleTabChange}
      data={results.items}
      errorMessage={errorMessage}
      currentPage={currentPage}
      handlePageChange={handlePageChange}
      totalPages={results.totalPages}
      leftDescription={results.leftDescription}
    />
  );
}
