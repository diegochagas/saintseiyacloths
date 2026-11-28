import { useTranslations } from "next-intl";
import ListItem from "./list-item";
import { GroupProps, SaintProps } from "@/pages/api/classes";

interface SaintsProps {
  data: GroupProps[];
}

export default function Saints({ data }: SaintsProps) {
  const t = useTranslations();

  return (
    <div className="flex flex-wrap gap-4 justify-center" data-testid="saints">
      {data.map((item) => (
        <div key={item.id} className="tz-panel p-1 tz-rise">
          <h4 className="tz-display uppercase text-center text-xs bg-neutral-900 text-white px-2 py-1 mb-1">
            {t(item.name, { count: 2 })}
          </h4>
          <ul className="flex flex-wrap gap-4 justify-center p-1">
            {item.saints && item.saints.length > 0 ? (
              item.saints?.map((saint: SaintProps) => (
                <ListItem
                  key={saint.id}
                  id={saint.id}
                  image={saint.image}
                  cloth={saint?.cloth?.name}
                  name={saint?.name}
                  history={saint?.history}
                  saintClass={saint?.group?.class}
                  version={saint?.version}
                  rank={saint?.rank}
                />
              ))
            ) : (
              <ListItem />
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
