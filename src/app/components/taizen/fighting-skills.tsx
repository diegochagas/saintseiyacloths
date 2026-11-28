import { useTranslations } from "next-intl";
import { FIGHTING_AXES } from "@/helpers/profiles";

const RADAR_RADIUS = 40;
const RADAR_CENTER = 50;
const MAX_LEVEL = 5;

// Point on axis `index` (0 = top, clockwise) at `level` of MAX_LEVEL.
function radarPoint(index: number, level: number): string {
  const angle = (Math.PI * 2 * index) / FIGHTING_AXES.length - Math.PI / 2;
  const distance = (RADAR_RADIUS * level) / MAX_LEVEL;
  const x = RADAR_CENTER + distance * Math.cos(angle);
  const y = RADAR_CENTER + distance * Math.sin(angle);
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}

function radarPolygon(levels: number[]): string {
  return levels.map((level, index) => radarPoint(index, level)).join(" ");
}

function RadarChart({ stats, label }: { stats: number[]; label: string }) {
  const outline = FIGHTING_AXES.map(() => MAX_LEVEL);

  return (
    <svg viewBox="0 0 100 100" className="w-28 h-28 md:w-32 md:h-32 flex-none" role="img" aria-label={label}>
      <circle cx={RADAR_CENTER} cy={RADAR_CENTER} r={RADAR_RADIUS} fill="none" stroke="#1a1a1a" strokeWidth="1" />
      <polygon points={radarPolygon(outline)} fill="none" stroke="#1a1a1a" strokeWidth="0.6" strokeDasharray="2 2" />
      <polygon className="tz-radar-shape" points={radarPolygon(stats)} fill="#8a8a8a" stroke="#1a1a1a" strokeWidth="1" />
      {FIGHTING_AXES.map((axis, index) => {
        const [x, y] = radarPoint(index, MAX_LEVEL + 0.9).split(",");
        return (
          <g key={axis}>
            <circle cx={x} cy={y} r="4.5" fill="#fff" stroke="#1a1a1a" strokeWidth="0.8" />
            <text x={x} y={y} fontSize="6" fontWeight="700" textAnchor="middle" dominantBaseline="central">
              {index + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function RadarLegend({ stats }: { stats: number[] }) {
  const t = useTranslations();

  return (
    <ol className="text-2xs leading-tight flex-none">
      {FIGHTING_AXES.map((axis, index) => (
        <li key={axis}>
          {index + 1} - {t(axis)} <span className="sr-only">: {stats[index]}/5</span>
        </li>
      ))}
    </ol>
  );
}

interface FightingSkillsProps {
  /** Five values from 1 to 5, in FIGHTING_AXES order; empty when unknown. */
  stats: number[];
  description?: string;
}

/**
 * "Habilidades de luta": the description next to the five-axis radar.
 * Without stats the box says the abilities are unknown.
 *
 * @example <FightingSkills stats={[5, 3, 2, 2, 3]} description="Fast, relentless punches." />
 */
export default function FightingSkills({ stats, description }: FightingSkillsProps) {
  const t = useTranslations();
  const summary = stats.map((value, index) => `${t(FIGHTING_AXES[index])} ${value}/5`).join(", ");

  return (
    <section className="tz-box p-3 flex flex-col gap-2" data-testid="fighting-skills">
      <h3 className="tz-pill tz-display text-base self-start">{t("fightingSkills")}</h3>
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs leading-snug flex-1 min-w-40">{description || t("unknown")}</p>
        {stats.length > 0 && (
          <>
            <RadarChart stats={stats} label={`${t("fightingSkills")}: ${summary}`} />
            <RadarLegend stats={stats} />
          </>
        )}
      </div>
    </section>
  );
}
