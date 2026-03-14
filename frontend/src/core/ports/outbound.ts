import {
  Route,
  ComplianceBalance,
  AdjustedCB,
  BankEntry,
  BankApplyResult,
  Pool,
} from "../domain/types";

// Outbound port — implemented by infrastructure adapter
export interface IRoutesRepository {
  getAll(): Promise<Route[]>;
  setBaseline(routeId: string): Promise<void>;
  getComparison(): Promise<{ baseline: Route; filteredRoute: Route[] }>;
}

export interface IComplianceRepository {
  computeCB(shipId: string, year: number): Promise<ComplianceBalance>;
  getAdjustedCB(shipId: string, year: number): Promise<AdjustedCB>;
}

export interface IBankingRepository {
  bankSurplus(shipId: string, year: number): Promise<{ entry: BankEntry }>;
  applyBank(shipId: string, year: number, amount: number): Promise<BankApplyResult>;
  getRecords(shipId: string, year: number): Promise<BankEntry[]>;
}

export interface IPoolingRepository {
  createPool(shipIds: string[], year: number): Promise<Pool>;
}
