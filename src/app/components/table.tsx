import { ReactNode } from "react";
import Pagination from "./pagination";
import Saints from "@/app/components/saints";
import { TabProps } from "./tabs";
import Error from "./error";
import AdBanner from "./adbanner";
import { EdgeTab, EdgeTabSpread } from "./taizen/class-rail";

interface TableProps {
  title: string;
  tabsTitle: string;
  /** Tabs on the page edges; the selected one is `activeTab`. */
  edgeTabs: EdgeTab[];
  activeTab: string;
  data: any[];
  currentPage: number;
  totalPages: number;
  handleTabChange: (tab: string) => void;
  handlePageChange: (page: number) => void;
  errorMessage: string;
  leftDescription?: string;
  rightDescription?: string;
  /** Block shown above the results (class introduction). */
  intro?: ReactNode;
}

type TableResultsProps = Pick<
  TableProps,
  "data" | "currentPage" | "totalPages" | "handlePageChange" | "leftDescription" | "rightDescription"
>;

// Result counters ("120 results 1 - 20" / "saints 80 of 88 revealed") above the list.
function TableDescriptions({ leftDescription, rightDescription }: TableResultsProps) {
  return (
    <p className="flex justify-between">
      {leftDescription && (
        <small className="mb-2 md:my-4 block text-2xs sm:text-xs">
          {leftDescription}
        </small>
      )}
      {rightDescription && (
        <small className="mb-2 md:my-4 block capitalize text-2xs sm:text-xs">
          {rightDescription}
        </small>
      )}
    </p>
  );
}

function TableResults(props: TableResultsProps) {
  const { data, currentPage, totalPages, handlePageChange } = props;

  return (
    <div className="flex flex-col justify-center relative w-full max-w-7xl mx-auto">
      <AdBanner dataAdSlot="4211636385" className="mt-5 mb-10" />

      <div className="tz-page p-3 md:p-5">
        <TableDescriptions {...props} />
        <Saints data={data} />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}

function TableBody(props: TableProps) {
  const { title, data, errorMessage, intro } = props;

  return (
    <div className="flex flex-col gap-6">
      {intro}
      {data?.length > 0 ? <TableResults {...props} /> : <Error title={title}>{errorMessage}</Error>}
    </div>
  );
}

export default function Table(props: TableProps) {
  const { title, tabsTitle, edgeTabs, activeTab, handleTabChange } = props;

  return (
    <div className="pt-24 md:pt-40 pb-16 w-full flex justify-center flex-col items-center">
      <div className="flex w-full max-w-7xl px-3">
        <h1 className="tz-display uppercase text-5xl md:text-7xl tz-rise">{title}</h1>
      </div>

      <EdgeTabSpread entries={edgeTabs} label={tabsTitle} activeId={activeTab} onSelect={handleTabChange}>
        <TableBody {...props} />
      </EdgeTabSpread>

      <AdBanner dataAdSlot="8270037567" className="mt-10" />
    </div>
  );
}
