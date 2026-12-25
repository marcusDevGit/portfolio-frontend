import { useMemo, useState } from "react";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type ContributionDay = {
  date: string;
  count: number;
  level: ContributionLevel;
};

export type GitHubContributions = {
  total: number;
  days: ContributionDay[];
};

const LEVEL_COLORS: Record<ContributionLevel, string> = {
  0: "var(--heatmap-0)",
  1: "var(--heatmap-1)",
  2: "var(--heatmap-2)",
  3: "var(--heatmap-3)",
  4: "var(--heatmap-4)",
};

const MONTH_LABELS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

function formatDatePtBr(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

function getContributionLabel(count: number): string {
  if (count === 0) return "Nenhuma contribuição";
  return count === 1 ? "1 contribuição" : `${count} contribuições`;
}

type ContributionHeatmapProps = {
  contributions?: GitHubContributions;
  status: "loading" | "error" | "success" | "idle";
};

export function ContributionHeatmap({
  contributions,
  status,
}: ContributionHeatmapProps) {
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  const { weeks, monthPositions } = useMemo(() => {
    if (!contributions?.days.length) {
      return { weeks: [] as (ContributionDay | null)[][], monthPositions: [] as { label: string; col: number }[] };
    }

    const firstDate = new Date(`${contributions.days[0].date}T00:00:00Z`);
    const leadingBlanks = Number.isNaN(firstDate.getUTCDay()) ? 0 : firstDate.getUTCDay();

    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: leadingBlanks }, () => null),
      ...contributions.days,
    ];

    const groupedWeeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      groupedWeeks.push(padded.slice(i, i + 7));
    }

    const labels: { label: string; col: number }[] = [];
    let lastMonth = -1;

    groupedWeeks.forEach((week, colIndex) => {
      const firstValidDay = week.find((d): d is ContributionDay => d !== null);
      if (!firstValidDay) return;
      const monthIndex = Number(firstValidDay.date.split("-")[1]) - 1;
      if (monthIndex >= 0 && monthIndex < 12 && monthIndex !== lastMonth) {
        labels.push({ label: MONTH_LABELS[monthIndex], col: colIndex });
        lastMonth = monthIndex;
      }
    });

    return { weeks: groupedWeeks, monthPositions: labels };
  }, [contributions]);

  if (status === "loading" && !contributions) {
    return (
      <div className="mb-8 bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6">
        <div className="h-[138px] flex items-center justify-center font-mono text-xs text-(--text-muted) animate-pulse">
          Carregando mapa de contribuições...
        </div>
      </div>
    );
  }

  if (!contributions || weeks.length === 0) {
    return (
      <div className="mb-8 bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 text-center text-sm text-(--text-muted)">
        Gráfico de contribuições temporariamente indisponível.
      </div>
    );
  }

  return (
    <div className="mb-8 bg-(--bg-surface) border border-(--border-subtle) rounded-md p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <p className="font-mono text-xs text-(--text-secondary)">
          <span className="text-(--text-primary) font-semibold">
            {contributions.total.toLocaleString("pt-BR")}
          </span>{" "}
          contribuições nos últimos 12 meses
        </p>

        <p
          aria-live="polite"
          className="font-mono text-xs text-(--text-muted) min-h-[1rem]"
        >
          {activeDay
            ? `${getContributionLabel(activeDay.count)} em ${formatDatePtBr(activeDay.date)}`
            : "Passe o mouse ou foque em um dia para ver detalhes"}
        </p>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="inline-block min-w-full">
          {/* Rótulos dos meses */}
          <div
            className="grid gap-[3px] mb-1.5"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(11px, 1fr))`,
            }}
            aria-hidden="true"
          >
            {weeks.map((_, colIdx) => {
              const entry = monthPositions.find((m) => m.col === colIdx);
              return (
                <span
                  key={colIdx}
                  className="font-mono text-[10px] text-(--text-muted) leading-none whitespace-nowrap"
                >
                  {entry?.label ?? ""}
                </span>
              );
            })}
          </div>

          {/* Grade de dias (7 linhas = Dom..Sáb) */}
          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(11px, 1fr))`,
            }}
            role="img"
            aria-label={`Mapa de contribuições do GitHub com ${contributions.total} contribuições nos últimos 12 meses`}
            onMouseLeave={() => setActiveDay(null)}
          >
            {weeks.map((week, colIdx) => (
              <div key={colIdx} className="grid grid-rows-7 gap-[3px]">
                {Array.from({ length: 7 }).map((_, rowIdx) => {
                  const day = week[rowIdx] ?? null;
                  if (!day) {
                    return <span key={rowIdx} className="aspect-square" aria-hidden="true" />;
                  }

                  return (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setActiveDay(day)}
                      onFocus={() => setActiveDay(day)}
                      onBlur={() => setActiveDay(null)}
                      aria-label={`${getContributionLabel(day.count)} em ${formatDatePtBr(day.date)}`}
                      className="aspect-square w-full rounded-[2px] border border-(--heatmap-border) hover:border-(--border-bright) focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-(--accent-primary) transition-transform duration-100 hover:scale-110 cursor-pointer"
                      style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legenda */}
      <div className="flex items-center justify-end gap-1.5 mt-3 font-mono text-[11px] text-(--text-muted)">
        <span>Menos</span>
        {([0, 1, 2, 3, 4] as ContributionLevel[]).map((level) => (
          <span
            key={level}
            className="w-2.5 h-2.5 rounded-[2px] border border-(--heatmap-border)"
            style={{ backgroundColor: LEVEL_COLORS[level] }}
            aria-hidden="true"
          />
        ))}
        <span>Mais</span>
      </div>
    </div>
  );
}
