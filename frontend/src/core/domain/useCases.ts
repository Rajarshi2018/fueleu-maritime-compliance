import { Route, ComparisonRow, AdjustedCB } from "./types";

// ─── GHG Targets per year (gCO₂e/MJ) ────────────────────────────────────────
export const GHG_TARGET: Record<number, number> = {
  2020: 91.16,
  2025: 89.34,
  2030: 80.22,
  2035: 69.51,
  2040: 55.65,
  2045: 34.82,
  2050: 14.94,
};

export const DEFAULT_GHG_TARGET = 89.34; // fallback when year not in table

export function getTarget(year: number): number {
  return GHG_TARGET[year] ?? DEFAULT_GHG_TARGET;
}

// ─── Route Use-cases ─────────────────────────────────────────────────────────
export function filterRoutes(
  routes: Route[],
  filters: { vesselType?: string; fuelType?: string; year?: string }
): Route[] {
  return routes.filter((r) => {
    if (filters.vesselType && r.vesselType !== filters.vesselType) return false;
    if (filters.fuelType && r.fuelType !== filters.fuelType) return false;
    if (filters.year && String(r.year) !== filters.year) return false;
    return true;
  });
}

export function extractFilterOptions(routes: Route[]) {
  return {
    vesselTypes: [...new Set(routes.map((r) => r.vesselType).filter(Boolean))],
    fuelTypes: [...new Set(routes.map((r) => r.fuelType).filter(Boolean))],
    years: [...new Set(routes.map((r) => r.year).filter(Boolean))].sort(),
  };
}

// ─── Comparison Use-cases ────────────────────────────────────────────────────
export function buildComparisonRows(
  baseline: Route,
  others: Route[]
): ComparisonRow[] {
  const all = [baseline, ...others];
  return all.map((route) => {
    const isBaseline = route.routeId === baseline.routeId;
    const percentDiff = isBaseline
      ? null
      : ((route.ghgIntensity / baseline.ghgIntensity) - 1) * 100;
    const target = getTarget(route.year);
    const compliant = route.ghgIntensity <= target;
    return { route, isBaseline, percentDiff, compliant, target };
  });
}

// ─── Pool validation ─────────────────────────────────────────────────────────
export function validatePool(members: (AdjustedCB & { selected: boolean })[]): {
  valid: boolean;
  sum: number;
  reason?: string;
} {
  const selected = members.filter((m) => m.selected);
  if (selected.length < 1) return { valid: false, sum: 0, reason: "Select at least one vessel" };
  const sum = selected.reduce((s, m) => s + (m.cb_after ?? 0), 0);
  if (sum < 0) return { valid: false, sum, reason: "Pool CB sum must be ≥ 0" };
  return { valid: true, sum };
}

// ─── Formatting helpers ──────────────────────────────────────────────────────
export function fmtNum(v: number | null | undefined, decimals = 2): string {
  if (v == null) return "—";
  return Number(v).toFixed(decimals);
}

export function fmtPct(v: number | null): string {
  if (v == null) return "—";
  return (v > 0 ? "+" : "") + v.toFixed(1) + "%";
}
