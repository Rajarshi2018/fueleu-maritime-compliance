import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Cell,
} from "recharts";
import { useComparison } from "../hooks/useComparison";
import {
  SectionHeader, Alert, Button, Badge, KpiCard,
  TableWrap, Th, Td, EmptyRow, Spinner,
} from "../../../shared/ui";
import { getTarget, fmtPct, fmtNum, DEFAULT_GHG_TARGET } from "../../../core/domain/useCases";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1c2235] border border-white/15 rounded-lg px-3 py-2 text-xs font-mono shadow-xl">
      <p className="text-white/50 mb-1">{label}</p>
      <p className="text-blue-300">{payload[0]?.value?.toFixed(2)} gCO₂e/MJ</p>
    </div>
  );
};

export default function ComparePage() {
  const { rows, loading, error, load } = useComparison();

  const baseline = rows.find((r) => r.isBaseline);
  const compliantCount = rows.filter((r) => r.compliant).length;
  // Use baseline year's target for KPI display, fall back to default
  const displayTarget = baseline ? getTarget(baseline.route.year) : DEFAULT_GHG_TARGET;

  const chartData = rows.map((r) => ({
    id: r.route.routeId,
    ghg: r.route.ghgIntensity,
    target: r.target,
    isBaseline: r.isBaseline,
    compliant: r.compliant,
  }));

  return (
    <div className="animate-fade-in">
      <SectionHeader
        title="Route Comparison"
        description={`Baseline vs alternatives · Year-specific EU GHG targets apply per route`}
      />

      {!rows.length && !loading && (
        <div className="flex items-center gap-4 mb-6">
          <Button onClick={load} loading={loading}>
            Load Comparison
          </Button>
          {error && <Alert variant="error">{error}</Alert>}
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-3 py-12 text-white/30 font-mono text-sm">
          <Spinner />
          Loading comparison data...
        </div>
      )}

      {rows.length > 0 && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <KpiCard
              label="Baseline Route"
              value={baseline?.route.routeId ?? "—"}
              color="blue"
            />
            <KpiCard
              label="Baseline GHG"
              value={fmtNum(baseline?.route.ghgIntensity)}
              unit="gCO₂e/MJ"
              color={baseline && baseline.route.ghgIntensity <= displayTarget ? "green" : "red"}
            />
            <KpiCard
              label={`EU Target (${baseline?.route.year ?? "—"})`}
              value={displayTarget.toFixed(2)}
              unit="gCO₂e/MJ"
              color="amber"
            />
            <KpiCard
              label="Compliant Routes"
              value={`${compliantCount} / ${rows.length}`}
              color={compliantCount === rows.length ? "green" : "amber"}
            />
          </div>

          {/* Table + Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <TableWrap>
              <thead>
                <tr>
                  <Th>Route</Th>
                  <Th right>Year</Th>
                  <Th right>GHG (gCO₂e/MJ)</Th>
                  <Th right>Target</Th>
                  <Th right>% vs Baseline</Th>
                  <Th>Status</Th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <EmptyRow cols={6} />
                ) : (
                  rows.map((row) => (
                    <tr
                      key={row.route.routeId}
                      className={`table-row-hover transition-colors ${row.isBaseline ? "baseline-row" : ""}`}
                    >
                      <Td mono>
                        <span className="text-blue-300 font-semibold">{row.route.routeId}</span>
                        {row.isBaseline && <Badge variant="blue">BASE</Badge>}
                      </Td>
                      <Td mono right>{row.route.year}</Td>
                      <Td mono right>{fmtNum(row.route.ghgIntensity)}</Td>
                      <Td mono right>
                        <span className="text-amber-400">{row.target.toFixed(2)}</span>
                      </Td>
                      <Td mono right>
                        {row.percentDiff == null ? (
                          <span className="text-white/25">—</span>
                        ) : (
                          <span className={row.percentDiff > 0 ? "text-red-400" : "text-green-400"}>
                            {fmtPct(row.percentDiff)}
                          </span>
                        )}
                      </Td>
                      <Td>
                        {row.compliant ? (
                          <Badge variant="green">✓ Compliant</Badge>
                        ) : (
                          <Badge variant="red">✗ Non-compliant</Badge>
                        )}
                      </Td>
                    </tr>
                  ))
                )}
              </tbody>
            </TableWrap>

            {/* Chart */}
            <div className="bg-[#1c2235] border border-white/8 rounded-xl p-5">
              <p className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest mb-3">
                GHG Intensity vs Target
              </p>
              <div className="flex gap-4 mb-3 flex-wrap">
                {[
                  { color: "bg-blue-500",  label: "Baseline" },
                  { color: "bg-green-500", label: "Compliant" },
                  { color: "bg-red-500",   label: "Non-compliant" },
                ].map(({ color, label }) => (
                  <span key={label} className="flex items-center gap-1.5 text-[0.7rem] font-mono text-white/40">
                    <span className={`w-2.5 h-2.5 rounded-sm ${color} inline-block`} />
                    {label}
                  </span>
                ))}
                <span className="flex items-center gap-1.5 text-[0.7rem] font-mono text-white/40">
                  <span className="w-6 border-t border-dashed border-amber-400 inline-block" />
                  Target
                </span>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData} barSize={36}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis
                    dataKey="id"
                    tick={{ fill: "#7a85a0", fontFamily: "DM Mono", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#7a85a0", fontFamily: "DM Mono", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                  {/* Draw a reference line per unique target value */}
                  {[...new Set(chartData.map((d) => d.target))].map((t) => (
                    <ReferenceLine
                      key={t}
                      y={t}
                      stroke="#f59e0b"
                      strokeDasharray="5 5"
                      strokeWidth={1.5}
                      label={{ value: `${t}`, fill: "#f59e0b", fontSize: 9, fontFamily: "DM Mono" }}
                    />
                  ))}
                  <Bar dataKey="ghg" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={entry.isBaseline ? "#3b82f6" : entry.compliant ? "#22c55e" : "#ef4444"}
                        fillOpacity={0.85}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4">
            <Button variant="ghost" size="sm" onClick={load} loading={loading}>
              ↺ Refresh
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
