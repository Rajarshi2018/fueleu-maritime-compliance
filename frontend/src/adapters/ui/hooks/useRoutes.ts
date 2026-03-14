import { useState, useEffect, useCallback } from "react";
import { Route } from "../../../core/domain/types";
import { filterRoutes, extractFilterOptions } from "../../../core/domain/useCases";
import { routesRepo } from "../../infrastructure/httpRepositories";

export interface RouteFilters {
  vesselType: string;
  fuelType: string;
  year: string;
}

export function useRoutes() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<RouteFilters>({
    vesselType: "",
    fuelType: "",
    year: "",
  });
  const [baselineMsg, setBaselineMsg] = useState<{ text: string; type: "ok" | "error" } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await routesRepo.getAll();
      setRoutes(data);
    } catch (e: any) {
      setError(e.message ?? "Failed to load routes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const setBaseline = useCallback(async (routeId: string) => {
    setBaselineMsg(null);
    try {
      await routesRepo.setBaseline(routeId);
      setBaselineMsg({ text: `Baseline set to ${routeId}`, type: "ok" });
      load();
    } catch (e: any) {
      setBaselineMsg({ text: e.message ?? "Failed", type: "error" });
    }
  }, [load]);

  const filtered = filterRoutes(routes, filters);
  const options = extractFilterOptions(routes);

  return {
    routes: filtered,
    loading,
    error,
    filters,
    setFilters,
    filterOptions: options,
    setBaseline,
    baselineMsg,
    reload: load,
  };
}
