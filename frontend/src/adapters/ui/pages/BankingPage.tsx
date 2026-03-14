import React, { useState } from "react";
import { useBanking } from "../hooks/useBanking";
import {
  SectionHeader, Alert, Button, Input, KpiCard, Card,
  TableWrap, Th, Td, LoadingRow, EmptyRow, Divider, Spinner,
} from "../../../shared/ui";

export default function BankingPage() {
  const {
    cbLoading, cbResult, cbMsg, computeCB,
    bankLoading, bankSurplus,
    applyLoading, applyResult, applyMsg, applyBank,
    records, recordsLoading, recordsMsg, fetchRecords,
  } = useBanking();

  // Compute CB form
  const [shipId, setShipId] = useState("");
  const [year, setYear] = useState("");

  // Apply form
  const [applyShipId, setApplyShipId] = useState("");
  const [applyYear, setApplyYear] = useState("");
  const [applyAmount, setApplyAmount] = useState("");

  const [showRecords, setShowRecords] = useState(false);

  const handleComputeCB = () => {
    if (!shipId.trim() || !year) return;
    computeCB(shipId.trim(), Number(year));
  };

  const handleBankSurplus = () => {
    if (!cbResult) return;
    bankSurplus(cbResult.shipId, cbResult.year);
  };

  const handleViewRecords = () => {
    if (!cbResult) return;
    fetchRecords(cbResult.shipId, cbResult.year);
    setShowRecords(true);
  };

  const handleApply = () => {
    if (!applyShipId.trim() || !applyYear || !applyAmount) return;
    applyBank(applyShipId.trim(), Number(applyYear), Number(applyAmount));
  };

  const cbPositive = cbResult && cbResult.cb_gco2eq > 0;
  const cbColor = cbResult
    ? cbResult.cb_gco2eq > 0 ? "green" : cbResult.cb_gco2eq < 0 ? "red" : "amber"
    : "default";

  return (
    <div className="animate-fade-in">
      <SectionHeader
        title="Banking — Article 20"
        description="Bank surplus compliance balance or apply banked credits to offset deficit"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ── Compute CB panel ── */}
        <Card>
          <p className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest mb-4">
            Compute Compliance Balance
          </p>

          <div className="flex flex-wrap gap-3 items-end mb-4">
            <Input
              label="Ship ID"
              placeholder="e.g. R001"
              value={shipId}
              onChange={(e) => setShipId(e.target.value)}
              style={{ width: 120 }}
              onKeyDown={(e) => e.key === "Enter" && handleComputeCB()}
            />
            <Input
              label="Year"
              type="number"
              placeholder="2024"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              style={{ width: 100 }}
            />
            <Button
              onClick={handleComputeCB}
              loading={cbLoading}
              disabled={!shipId.trim() || !year}
              className="mt-auto"
            >
              Compute CB
            </Button>
          </div>

          {cbMsg && (
            <Alert variant={cbMsg.type === "ok" ? "ok" : cbMsg.type === "error" ? "error" : "info"}>
              {cbMsg.text}
            </Alert>
          )}

          {cbResult && (
            <>
              <Divider />
              <div className="grid grid-cols-3 gap-3 mb-4">
                <KpiCard label="Ship ID" value={cbResult.shipId} color="blue" />
                <KpiCard label="Year" value={cbResult.year} />
                <KpiCard
                  label="CB (gCO₂e)"
                  value={cbResult.cb_gco2eq.toFixed(1)}
                  color={cbColor}
                />
              </div>

              {cbResult.cb_gco2eq <= 0 && (
                <Alert variant="info">
                  Only positive CB can be banked. This vessel has a deficit or zero balance.
                </Alert>
              )}

              <div className="flex gap-2 mt-3 flex-wrap">
                <Button
                  variant="success"
                  size="sm"
                  disabled={!cbPositive}
                  loading={bankLoading}
                  onClick={handleBankSurplus}
                >
                  + Bank Surplus
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleViewRecords}
                >
                  View Records
                </Button>
              </div>
            </>
          )}
        </Card>

        {/* ── Apply Banking panel ── */}
        <Card>
          <p className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest mb-4">
            Apply Banked Surplus
          </p>

          <div className="flex flex-wrap gap-3 items-end mb-4">
            <Input
              label="Ship ID"
              placeholder="e.g. R002"
              value={applyShipId}
              onChange={(e) => setApplyShipId(e.target.value)}
              style={{ width: 120 }}
            />
            <Input
              label="Year"
              type="number"
              placeholder="2024"
              value={applyYear}
              onChange={(e) => setApplyYear(e.target.value)}
              style={{ width: 100 }}
            />
            <Input
              label="Amount (gCO₂e)"
              type="number"
              placeholder="e.g. 500"
              value={applyAmount}
              onChange={(e) => setApplyAmount(e.target.value)}
              style={{ width: 140 }}
            />
          </div>

          <Button
            onClick={handleApply}
            loading={applyLoading}
            disabled={!applyShipId.trim() || !applyYear || !applyAmount}
          >
            Apply Banking
          </Button>

          {applyMsg && (
            <Alert variant={applyMsg.type === "ok" ? "ok" : applyMsg.type === "error" ? "error" : "info"}>
              {applyMsg.text}
            </Alert>
          )}

          {applyResult && (
            <>
              <Divider />
              <div className="grid grid-cols-3 gap-3">
                <KpiCard label="Ship ID" value={applyResult.shipId} color="blue" />
                <KpiCard label="Year" value={applyResult.year} />
                <KpiCard
                  label="Applied (gCO₂e)"
                  value={`+${applyResult.applied.toFixed(1)}`}
                  color="green"
                />
              </div>
            </>
          )}
        </Card>
      </div>

      {/* ── Bank Records ── */}
      {showRecords && (
        <Card className="mt-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[0.67rem] font-mono text-white/35 uppercase tracking-widest">
              Bank Records — {cbResult?.shipId} / {cbResult?.year}
            </p>
            <Button variant="ghost" size="sm" onClick={() => setShowRecords(false)}>
              ✕ Close
            </Button>
          </div>

          {recordsMsg && <Alert variant="error">{recordsMsg.text}</Alert>}

          <TableWrap>
            <thead>
              <tr>
                <Th>Ship ID</Th>
                <Th>Year</Th>
                <Th right>Amount (gCO₂e)</Th>
              </tr>
            </thead>
            <tbody>
              {recordsLoading ? (
                <LoadingRow cols={3} />
              ) : !records || records.length === 0 ? (
                <EmptyRow cols={3} message="No bank records found" />
              ) : (
                records.map((r, i) => (
                  <tr key={i} className="table-row-hover">
                    <Td mono><span className="text-blue-300">{r.shipId}</span></Td>
                    <Td mono>{r.year}</Td>
                    <Td mono right>
                      <span className="text-green-400">{r.amount_gco2eq?.toFixed(1)}</span>
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </TableWrap>
        </Card>
      )}
    </div>
  );
}
