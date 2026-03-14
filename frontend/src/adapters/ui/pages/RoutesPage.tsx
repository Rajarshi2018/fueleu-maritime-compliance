import React from "react";
import { useRoutes } from "../hooks/useRoutes";
import {
  SectionHeader, Alert, Button, Select, Badge,
  TableWrap, Th, Td, LoadingRow, EmptyRow,
} from "../../../shared/ui";

export default function RoutesPage() {
  const {
    routes, loading, error,
    filters, setFilters, filterOptions,
    setBaseline, baselineMsg, reload,
  } = useRoutes();

  return (
    <div className="animate-fade-in">
      <SectionHeader
        title="Vessel Routes"
        description="All registered voyage routes · GHG intensity measured in gCO₂e/MJ"
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5 items-end">
        <Select
          label="Vessel Type"
          value={filters.vesselType}
          onChange={(e) => setFilters((f) => ({ ...f, vesselType: e.target.value }))}
        >
          <option value="">All Types</option>
          {filterOptions.vesselTypes.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </Select>

        <Select
          label="Fuel Type"
          value={filters.fuelType}
          onChange={(e) => setFilters((f) => ({ ...f, fuelType: e.target.value }))}
        >
          <option value="">All Fuels</option>
          {filterOptions.fuelTypes.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </Select>

        <Select
          label="Year"
          value={filters.year}
          onChange={(e) => setFilters((f) => ({ ...f, year: e.target.value }))}
        >
          <option value="">All Years</option>
          {filterOptions.years.map((v) => (
            <option key={v} value={String(v)}>{v}</option>
          ))}
        </Select>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setFilters({ vesselType: "", fuelType: "", year: "" })}
        >
          Clear
        </Button>

        <Button variant="ghost" size="sm" onClick={reload}>
          ↺ Refresh
        </Button>
      </div>

      {error && <Alert variant="error">{error}</Alert>}
      {baselineMsg && (
        <Alert variant={baselineMsg.type === "ok" ? "ok" : "error"}>{baselineMsg.text}</Alert>
      )}

      <TableWrap>
        <thead>
          <tr>
            <Th>Route ID</Th>
            <Th>Vessel Type</Th>
            <Th>Fuel Type</Th>
            <Th>Year</Th>
            <Th right>GHG (gCO₂e/MJ)</Th>
            <Th right>Fuel (t)</Th>
            <Th right>Distance (km)</Th>
            <Th right>Emissions (t)</Th>
            <Th>Baseline</Th>
            <Th>Action</Th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <LoadingRow cols={10} />
          ) : routes.length === 0 ? (
            <EmptyRow cols={10} message="No routes match current filters" />
          ) : (
            routes.map((r) => (
              <tr
                key={r.routeId}
                className={`table-row-hover transition-colors ${r.isBaseline ? "baseline-row" : ""}`}
              >
                <Td mono>
                  <span className="text-blue-300 font-semibold">{r.routeId}</span>
                </Td>
                <Td>{r.vesselType || "—"}</Td>
                <Td>{r.fuelType || "—"}</Td>
                <Td mono>{r.year || "—"}</Td>
                <Td mono right>
                  <span className={r.ghgIntensity <= 89.3368 ? "text-green-400" : "text-red-400"}>
                    {r.ghgIntensity?.toFixed(2) ?? "—"}
                  </span>
                </Td>
                <Td mono right>{r.fuelConsumption?.toFixed(2) ?? "—"}</Td>
                <Td mono right>{r.distance?.toFixed(0) ?? "—"}</Td>
                <Td mono right>{r.totalEmissions?.toFixed(2) ?? "—"}</Td>
                <Td>
                  {r.isBaseline ? (
                    <Badge variant="blue">Baseline</Badge>
                  ) : (
                    <span className="text-white/20 text-xs font-mono">—</span>
                  )}
                </Td>
                <Td>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setBaseline(r.routeId)}
                    disabled={r.isBaseline}
                  >
                    Set Baseline
                  </Button>
                </Td>
              </tr>
            ))
          )}
        </tbody>
      </TableWrap>

      <p className="mt-3 text-[0.7rem] font-mono text-white/20">
        {routes.length} route{routes.length !== 1 ? "s" : ""} shown
      </p>
    </div>
  );
}
