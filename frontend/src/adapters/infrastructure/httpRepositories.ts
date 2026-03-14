import {
  IRoutesRepository,
  IComplianceRepository,
  IBankingRepository,
  IPoolingRepository,
} from "../../core/ports/outbound";
import {
  Route,
  ComplianceBalance,
  AdjustedCB,
  BankEntry,
  BankApplyResult,
  Pool,
} from "../../core/domain/types";

const BASE = process.env.REACT_APP_API_URL ?? "http://localhost:5000/api";

async function http<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = data?.message ?? `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data as T;
}

// ─── Routes ──────────────────────────────────────────────────────────────────
export class HttpRoutesRepository implements IRoutesRepository {
  async getAll(): Promise<Route[]> {
    return http<Route[]>("/routes");
  }

  async setBaseline(routeId: string): Promise<void> {
    await http<{ message: string }>(`/routes/${routeId}/baseline`, {
      method: "POST",
    });
  }

  async getComparison(): Promise<{ baseline: Route; filteredRoute: Route[] }> {
    return http<{ baseline: Route; filteredRoute: Route[] }>("/routes/comparison");
  }
}

// ─── Compliance ──────────────────────────────────────────────────────────────
export class HttpComplianceRepository implements IComplianceRepository {
  async computeCB(shipId: string, year: number): Promise<ComplianceBalance> {
    return http<ComplianceBalance>(`/compliance/cb?shipId=${shipId}&year=${year}`);
  }

  async getAdjustedCB(shipId: string, year: number): Promise<AdjustedCB> {
    return http<AdjustedCB>(`/compliance/adjusted-cb?shipId=${shipId}&year=${year}`);
  }
}

// ─── Banking ─────────────────────────────────────────────────────────────────
export class HttpBankingRepository implements IBankingRepository {
  async bankSurplus(shipId: string, year: number): Promise<{ entry: BankEntry }> {
    return http<{ entry: BankEntry }>("/banking/bank", {
      method: "POST",
      body: JSON.stringify({ shipId, year }),
    });
  }

  async applyBank(
    shipId: string,
    year: number,
    amount: number
  ): Promise<BankApplyResult> {
    return http<BankApplyResult>("/banking/apply", {
      method: "POST",
      body: JSON.stringify({ shipId, year, amount }),
    });
  }

  async getRecords(shipId: string, year: number): Promise<BankEntry[]> {
    const data = await http<{ records: BankEntry[] }>(
      `/banking/records?shipId=${shipId}&year=${year}`
    );
    return data.records;
  }
}

// ─── Pooling ─────────────────────────────────────────────────────────────────
export class HttpPoolingRepository implements IPoolingRepository {
  async createPool(shipIds: string[], year: number): Promise<Pool> {
    return http<Pool>("/pools", {
      method: "POST",
      body: JSON.stringify({ shipIds, year }),
    });
  }
}

// ─── Singleton instances ─────────────────────────────────────────────────────
export const routesRepo = new HttpRoutesRepository();
export const complianceRepo = new HttpComplianceRepository();
export const bankingRepo = new HttpBankingRepository();
export const poolingRepo = new HttpPoolingRepository();
