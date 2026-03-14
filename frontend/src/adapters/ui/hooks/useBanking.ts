import { useState, useCallback } from "react";
import { ComplianceBalance, BankEntry, BankApplyResult } from "../../../core/domain/types";
import { bankingRepo, complianceRepo } from "../../infrastructure/httpRepositories";

type Msg = { text: string; type: "ok" | "error" | "info" };

export function useBanking() {
  // Compute CB
  const [cbLoading, setCbLoading] = useState(false);
  const [cbResult, setCbResult] = useState<ComplianceBalance | null>(null);
  const [cbMsg, setCbMsg] = useState<Msg | null>(null);

  // Bank
  const [bankLoading, setBankLoading] = useState(false);

  // Apply
  const [applyLoading, setApplyLoading] = useState(false);
  const [applyResult, setApplyResult] = useState<BankApplyResult | null>(null);
  const [applyMsg, setApplyMsg] = useState<Msg | null>(null);

  // Records
  const [records, setRecords] = useState<BankEntry[] | null>(null);
  const [recordsLoading, setRecordsLoading] = useState(false);
  const [recordsMsg, setRecordsMsg] = useState<Msg | null>(null);

  const computeCB = useCallback(async (shipId: string, year: number) => {
    setCbLoading(true);
    setCbMsg(null);
    setCbResult(null);
    try {
      const data = await complianceRepo.computeCB(shipId, year);
      setCbResult(data);
    } catch (e: any) {
      setCbMsg({ text: e.message ?? "Error computing CB", type: "error" });
    } finally {
      setCbLoading(false);
    }
  }, []);

  const bankSurplus = useCallback(async (shipId: string, year: number) => {
    setBankLoading(true);
    setCbMsg(null);
    try {
      const data = await bankingRepo.bankSurplus(shipId, year);
      setCbMsg({ text: `Surplus of ${data.entry.amount_gco2eq?.toFixed(1)} gCO₂e banked successfully`, type: "ok" });
    } catch (e: any) {
      setCbMsg({ text: e.message ?? "Banking failed", type: "error" });
    } finally {
      setBankLoading(false);
    }
  }, []);

  const applyBank = useCallback(async (shipId: string, year: number, amount: number) => {
    setApplyLoading(true);
    setApplyMsg(null);
    setApplyResult(null);
    try {
      const data = await bankingRepo.applyBank(shipId, year, amount);
      setApplyResult(data);
      setApplyMsg({ text: "Banking applied successfully", type: "ok" });
    } catch (e: any) {
      setApplyMsg({ text: e.message ?? "Apply failed", type: "error" });
    } finally {
      setApplyLoading(false);
    }
  }, []);

  const fetchRecords = useCallback(async (shipId: string, year: number) => {
    setRecordsLoading(true);
    setRecordsMsg(null);
    try {
      const data = await bankingRepo.getRecords(shipId, year);
      setRecords(data);
    } catch (e: any) {
      setRecordsMsg({ text: e.message ?? "No records found", type: "error" });
      setRecords(null);
    } finally {
      setRecordsLoading(false);
    }
  }, []);

  return {
    cbLoading, cbResult, cbMsg,
    bankLoading, bankSurplus,
    applyLoading, applyResult, applyMsg, applyBank,
    records, recordsLoading, recordsMsg, fetchRecords,
    computeCB,
  };
}
