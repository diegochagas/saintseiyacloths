import Link from "next/link";
import { useTranslations } from "next-intl";
import { Fragment, ReactNode } from "react";
import classesJson from "@/pages/api/data/classes.json";

/** One tab on the page edge. `group` puts a small heading before the first tab of each group. */
export interface EdgeTab {
  id: string;
  label: string;
  group?: string;
  /** Destination when the tabs are links; ignored when the spread gets `onSelect`. */
  href?: string;
}

interface EdgeTabsProps {
  activeId?: string;
  /** In-page tab change (the list pages); without it the tabs are links. */
  onSelect?: (id: string) => void;
}

function EdgeTabItem({ entry, activeId, onSelect }: EdgeTabsProps & { entry: EdgeTab }) {
  const current = entry.id === activeId ? "true" : undefined;

  if (onSelect) {
    return (
      <button type="button" className="tz-tab tz-display w-full" aria-current={current} onClick={() => onSelect(entry.id)}>
        {entry.label}
      </button>
    );
  }
  return (
    <Link className="tz-tab tz-display" aria-current={current} href={entry.href ?? "#"}>
      {entry.label}
    </Link>
  );
}

function EdgeTabList({ entries, className, ...tabs }: EdgeTabsProps & { entries: EdgeTab[]; className: string }) {
  return (
    <ul className={className}>
      {entries.map((entry, index) => (
        <Fragment key={entry.id}>
          {entry.group && entry.group !== entries[index - 1]?.group && (
            <li className="tz-tab-group tz-display" aria-hidden="true">
              {entry.group}
            </li>
          )}
          <li>
            <EdgeTabItem entry={entry} {...tabs} />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}

interface EdgeTabSpreadProps extends EdgeTabsProps {
  entries: EdgeTab[];
  /** Accessible name of the navigation ("Classes", "Artists"…). */
  label: string;
  children: ReactNode;
}

/**
 * Page frame with the selector of the book: tabs sticking out of the left and right
 * page edges on wide screens. Below 1280px there is no room beside the page, so the
 * same tabs become one horizontally scrolling strip above it.
 *
 * @example <EdgeTabSpread label="Artists" entries={artistTabs} activeId="1" onSelect={openArtist}>…</EdgeTabSpread>
 */
export function EdgeTabSpread({ entries, label, children, ...tabs }: EdgeTabSpreadProps) {
  const half = Math.ceil(entries.length / 2);
  const railClass =
    "hidden xl:flex flex-col gap-1 sticky top-44 self-start py-6 max-h-[calc(100vh-11rem)] overflow-y-auto overflow-x-hidden";

  return (
    <div className="w-full max-w-[1600px] mx-auto xl:grid xl:grid-cols-[9.5rem_minmax(0,1fr)_9.5rem]">
      <nav aria-label={label} className="xl:contents">
        <EdgeTabList entries={entries} className="tz-strip-scroll xl:hidden flex items-start gap-1 overflow-x-auto px-3 pb-2" {...tabs} />
        <EdgeTabList entries={entries.slice(0, half)} className={`tz-rail-left order-1 ${railClass}`} {...tabs} />
        <EdgeTabList entries={entries.slice(half)} className={`tz-rail-right order-3 ${railClass}`} {...tabs} />
      </nav>
      <div className="order-2 min-w-0 px-3 xl:px-0">{children}</div>
    </div>
  );
}

/**
 * The class tabs, each linking to its class list.
 *
 * @example const tabs = useClassEdgeTabs(); // [{ id: "angels", label: "Angels", href: "/classes?q=angels&p=1" }, …]
 */
export function useClassEdgeTabs(): EdgeTab[] {
  const t = useTranslations();
  return classesJson.map((entry) => ({
    id: entry.id,
    label: t(entry.name, { count: 2 }),
    href: `/classes?q=${entry.id}&p=1`,
  }));
}

interface ClassSpreadProps {
  activeClass?: string;
  onSelect?: (classId: string) => void;
  children: ReactNode;
}

/**
 * EdgeTabSpread with the classes as tabs.
 *
 * @example <ClassSpread activeClass="saints"><article>…</article></ClassSpread>
 */
export default function ClassSpread({ activeClass, onSelect, children }: ClassSpreadProps) {
  const t = useTranslations();

  return (
    <EdgeTabSpread entries={useClassEdgeTabs()} label={t("classes")} activeId={activeClass} onSelect={onSelect}>
      {children}
    </EdgeTabSpread>
  );
}
