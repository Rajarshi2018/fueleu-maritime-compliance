import { useState, useCallback, useMemo } from "react";
import { AdjustedCB, Pool } from "../../../core/domain/types";
import { validatePool } from "../../../core/domain/useCases";
import { complianceRepo, poolingRepo } from "../../infrastructure/httpRepositories";

export type PoolMemberState = AdjustedCB & { selected: boolean };

type Msg = { text: string; type: "ok" | "error" | "info" };

export function usePooling() {
  const [members, setMembers] = useState<PoolMemberState[]>([]);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [fetchMsg, setFetchMsg] = useState<Msg | null>(null);

  const [createLoading, setCreateLoading] = useState(false);
  const [createMsg, setCreateMsg] = useState<Msg | null>(null);
  const [poolResult, setPoolResult] = useState<Pool | null>(null);

  const fetchAdjustedCBs = useCallback(async (shipIds: string[], year: number) => {
    setFetchLoading(true);
    setFetchMsg(null);
    setMembers([]);
    const results: PoolMemberState[] = [];
    const errors: string[] = [];
    await Promise.all(
      shipIds.map(async (shipId) => {
        try {
          const data = await complianceRepo.getAdjustedCB(shipId, year);
          results.push({ ...data, selected: true });
        } catch {
          errors.push(shipId);
        }
      })
    );
    if (results.length === 0) {
      setFetchMsg({ text: `No adjusted CB found${errors.length ? ` for: ${errors.join(", ")}` : ""}`, type: "error" });
    } else {
      setMembers(results);
      if (errors.length) {
        setFetchMsg({ text: `Could not fetch CB for: ${errors.join(", ")}`, type: "info" });
      }
    }
    setFetchLoading(false);
  }, []);

  const toggleMember = useCallback((shipId: string, selected: boolean) => {
    setMembers((prev) => prev.map((m) => m.shipId === shipId ? { ...m, selected } : m));
  }, []);

  const validation = useMemo(() => validatePool(members), [members]);

  const createPool = useCallback(async (year: number) => {
    const selected = members.filter((m) => m.selected).map((m) => m.shipId);
    setCreateLoading(true);
    setCreateMsg(null);
    setPoolResult(null);
    try {
      const data = await poolingRepo.createPool(selected, year);
      setPoolResult(data);
      setCreateMsg({ text: "Pool created successfully", type: "ok" });
    } catch (e: any) {
      setCreateMsg({ text: e.message ?? "Pool creation failed", type: "error" });
    } finally {
      setCreateLoading(false);
    }
  }, [members]);

  return {
    members, fetchAdjustedCBs, fetchLoading, fetchMsg,
    toggleMember,
    validation,
    createPool, createLoading, createMsg, poolResult,
  };
}
