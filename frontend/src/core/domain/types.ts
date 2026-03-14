// ─── Route ───────────────────────────────────────────────────────────────────
export interface Route {
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumption: number;
  distance: number;
  totalEmissions: number;
  isBaseline?: boolean;
}

// ─── Compliance ──────────────────────────────────────────────────────────────
export interface ComplianceBalance {
  shipId: string;
  year: number;
  cb_gco2eq: number;
}

export interface AdjustedCB {
  shipId: string;
  year: number;
  cb_before: number;
  banked: number;
  cb_after: number;
}

// ─── Banking ─────────────────────────────────────────────────────────────────
export interface BankEntry {
  _id?: string;
  shipId: string;
  year: number;
  amount_gco2eq: number;
}

export interface BankApplyResult {
  shipId: string;
  year: number;
  applied: number;
}

// ─── Pooling ─────────────────────────────────────────────────────────────────
export interface PoolMember {
  poolId?: string;
  shipId: string;
  cb_before: number;
  cb_after: number;
}

export interface Pool {
  pool_id: string;
  members: PoolMember[];
}

// ─── Comparison ──────────────────────────────────────────────────────────────
export interface ComparisonRow {
  route: Route;
  isBaseline: boolean;
  percentDiff: number | null;
  compliant: boolean;
  target: number; // year-specific GHG target in gCO₂e/MJ
}

export const GHG_TARGET = 89.3368; // gCO₂e/MJ — 2% below EU 91.16 threshold
