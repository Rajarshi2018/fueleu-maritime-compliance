import React, { useState } from "react";
import { usePooling } from "../hooks/usePooling";
import {
  SectionHeader, Alert, Button, Input, KpiCard, Card,
  TableWrap, Th, Td, LoadingRow, EmptyRow, Divider, Badge,
} from "../../../shared/ui";
import { fmtNum } from "../../../core/domain/useCases";

export default function PoolingPage() {
  const {
    members, fetchAdjustedCBs, fetchLoading, fetchMsg,
    toggleMember,
    validation,
    createPool, createLoading, createMsg, poolResult,
  } = usePooling();

  const [year, setYear] = useState("");
  const [shipIdsRaw, setShipIdsRaw] = useState("");

  const handleFetch = () => {
    const ids = shipIdsRaw.split(",").map((s) => s.trim()).filter(Boolean);
    if (!year || ids.length === 0) return;
    fetchAdjustedCBs(ids, Number(year));
  };

  const handleCreate = () => {
    if (!year || !validation.valid) return;
    createPool(Number(year));
  };

  const maxAbs = members.length
    ? Math.max(...members.map((m) => Math.abs(m.cb_after ?? 0)), 1)
    : 1;

  return (
    <div className="animate-fade-in">
      <SectionHeader
        title="Pooling — Article 21"
        description="Create compliance pools across vessels · aggregate CB must be ≥ 0"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ── Fetch Adjusted CBs ── */}
        <Card>
          <p className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest mb-4">
            Fetch Adjusted CB per Ship
          </p>

          <div className="flex flex-wrap gap-3 items-end mb-4">
            <Input
              label="Year"
              type="number"
              placeholder="2024"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              style={{ width: 110 }}
            />
            <Input
              label="Ship IDs (comma-separated)"
              placeholder="R001, R002, R003"
              value={shipIdsRaw}
              onChange={(e) => setShipIdsRaw(e.target.value)}
              style={{ width: 220 }}
              onKeyDown={(e) => e.key === "Enter" && handleFetch()}
            />
            <Button
              onClick={handleFetch}
              loading={fetchLoading}
              disabled={!year || !shipIdsRaw.trim()}
              className="mt-auto"
            >
              Fetch CB
            </Button>
          </div>

          {fetchMsg && (
            <Alert variant={fetchMsg.type === "ok" ? "ok" : fetchMsg.type === "error" ? "error" : "info"}>
              {fetchMsg.text}
            </Alert>
          )}

          {members.length > 0 && (
            <>
              <Divider />
              <p className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest mb-3">
                Members ({members.length})
              </p>

              {/* Member list with visual CB bars */}
              <div className="space-y-1 mb-4">
                {members.map((m) => {
                  const barPct = Math.min(100, (Math.abs(m.cb_after ?? 0) / maxAbs) * 100);
                  const positive = (m.cb_after ?? 0) >= 0;
                  return (
                    <label
                      key={m.shipId}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/4 cursor-pointer transition-colors group"
                    >
                      <input
                        type="checkbox"
                        checked={m.selected}
                        onChange={(e) => toggleMember(m.shipId, e.target.checked)}
                        className="w-3.5 h-3.5 accent-blue-500 cursor-pointer flex-shrink-0"
                      />
                      <span className="font-mono text-sm text-blue-300 font-semibold min-w-[60px]">
                        {m.shipId}
                      </span>
                      {/* Bar */}
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${positive ? "bg-green-500/60" : "bg-red-500/60"}`}
                          style={{ width: `${barPct}%` }}
                        />
                      </div>
                      <span
                        className={`font-mono text-xs min-w-[90px] text-right ${
                          positive ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {fmtNum(m.cb_after, 1)} gCO₂e
                      </span>
                      {!m.selected && (
                        <span className="text-[0.65rem] font-mono text-white/20">excluded</span>
                      )}
                    </label>
                  );
                })}
              </div>

              {/* Pool sum indicator */}
              <div
                className={`flex items-center justify-between px-4 py-3 rounded-lg border text-sm font-mono ${
                  validation.valid
                    ? "bg-green-500/8 border-green-500/25"
                    : "bg-red-500/8 border-red-500/25"
                }`}
              >
                <span className="text-white/50">Pool CB Sum:</span>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-bold text-base ${
                      validation.valid ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {fmtNum(validation.sum, 1)} gCO₂e
                  </span>
                  {validation.valid ? (
                    <Badge variant="green">Valid ≥ 0</Badge>
                  ) : (
                    <Badge variant="red">Invalid</Badge>
                  )}
                </div>
              </div>

              {validation.reason && (
                <p className="mt-2 text-xs font-mono text-red-400/70">{validation.reason}</p>
              )}
            </>
          )}
        </Card>

        {/* ── Create Pool ── */}
        <Card>
          <p className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest mb-4">
            Create Pool
          </p>

          {/* Rules reminder */}
          <div className="bg-white/3 border border-white/8 rounded-lg p-3 mb-4 space-y-1.5">
            <p className="text-[0.7rem] font-mono text-white/30 uppercase tracking-wider mb-2">Rules</p>
            <p className="text-xs font-mono text-white/40 flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">▸</span>
              Sum of all members' adjusted CB must be ≥ 0
            </p>
            <p className="text-xs font-mono text-white/40 flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">▸</span>
              Deficit ships cannot exit worse than they entered
            </p>
            <p className="text-xs font-mono text-white/40 flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">▸</span>
              Surplus ships cannot exit with a negative balance
            </p>
          </div>

          {createMsg && (
            <Alert variant={createMsg.type === "ok" ? "ok" : createMsg.type === "error" ? "error" : "info"}>
              {createMsg.text}
            </Alert>
          )}

          <Button
            onClick={handleCreate}
            loading={createLoading}
            disabled={!validation.valid || members.length === 0}
            className="mt-3"
          >
            Create Pool
          </Button>

          {poolResult && (
            <>
              <Divider />
              <div className="mb-3 flex items-center gap-2">
                <span className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest">
                  Pool Allocation
                </span>
                <Badge variant="blue">
                  ID …{String(poolResult.pool_id).slice(-8)}
                </Badge>
              </div>

              <TableWrap>
                <thead>
                  <tr>
                    <Th>Ship</Th>
                    <Th right>CB Before</Th>
                    <Th right>CB After</Th>
                    <Th right>Change</Th>
                  </tr>
                </thead>
                <tbody>
                  {poolResult.members.length === 0 ? (
                    <EmptyRow cols={4} />
                  ) : (
                    poolResult.members.map((m) => {
                      const delta = (m.cb_after ?? 0) - (m.cb_before ?? 0);
                      return (
                        <tr key={m.shipId} className="table-row-hover">
                          <Td mono>
                            <span className="text-blue-300 font-semibold">{m.shipId}</span>
                          </Td>
                          <Td mono right>
                            <span className={(m.cb_before ?? 0) >= 0 ? "text-green-400" : "text-red-400"}>
                              {fmtNum(m.cb_before, 1)}
                            </span>
                          </Td>
                          <Td mono right>
                            <span className={(m.cb_after ?? 0) >= 0 ? "text-green-400" : "text-red-400"}>
                              {fmtNum(m.cb_after, 1)}
                            </span>
                          </Td>
                          <Td mono right>
                            <span className={delta > 0 ? "text-green-400" : delta < 0 ? "text-red-400" : "text-white/30"}>
                              {delta > 0 ? "+" : ""}{fmtNum(delta, 1)}
                            </span>
                          </Td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </TableWrap>

              {/* Summary KPIs */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <KpiCard
                  label="Members in Pool"
                  value={poolResult.members.length}
                  color="blue"
                />
                <KpiCard
                  label="Net CB"
                  value={fmtNum(
                    poolResult.members.reduce((s, m) => s + (m.cb_after ?? 0), 0),
                    1
                  )}
                  unit="gCO₂e"
                  color={
                    poolResult.members.reduce((s, m) => s + (m.cb_after ?? 0), 0) >= 0
                      ? "green"
                      : "red"
                  }
                />
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
