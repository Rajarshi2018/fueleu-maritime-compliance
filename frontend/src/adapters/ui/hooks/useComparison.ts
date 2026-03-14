import { useState, useCallback } from "react";
import { ComparisonRow } from "../../../core/domain/types";
import { buildComparisonRows } from "../../../core/domain/useCases";
import { routesRepo } from "../../infrastructure/httpRepositories";

export function useComparison() {
  const [rows, setRows] = useState<ComparisonRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { baseline, filteredRoute } = await routesRepo.getComparison();
      setRows(buildComparisonRows(baseline, filteredRoute));
    } catch (e: any) {
      setError(e.message ?? "Failed to load comparison");
    } finally {
      setLoading(false);
    }
  }, []);

  return { rows, loading, error, load };
}
