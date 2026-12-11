"use client";

import { useLang } from "./providers";

// ============================================================
// Site stats — real numbers only, passed in from the server so
// they appear in the page's HTML (no count-up from zero).
// ============================================================

function StatItem({
  value,
  label,
  icon,
}: {
  value: number;
  label: string;
  icon: string;
}) {
  return (
    <div className="group relative overflow-hidden p-5 sm:p-6 rounded-2xl border border-card-border bg-card-bg/50 hover:bg-card-bg hover:border-accent/30 transition-all">
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br from-accent/20 to-cyan-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <div className="text-2xl mb-2 opacity-80">{icon}</div>
        <p className="text-3xl sm:text-4xl font-bold">
          <span className="gradient-text">{value}</span>
        </p>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-medium">{label}</p>
      </div>
    </div>
  );
}

export function StatsCounter({
  toolsCount,
  guidesCount,
  categoriesCount,
}: {
  toolsCount: number;
  guidesCount: number;
  categoriesCount: number;
}) {
  const { t } = useLang();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      <StatItem value={toolsCount} label={t("stats.tools")} icon="🛠️" />
      <StatItem value={guidesCount} label={t("stats.guides")} icon="📚" />
      <StatItem value={categoriesCount} label={t("stats.categories")} icon="🗂️" />
    </div>
  );
}
