import React from "react";

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = "sm" }: { size?: "sm" | "md" }) {
  const cls = size === "sm" ? "w-4 h-4 border-2" : "w-6 h-6 border-2";
  return (
    <span
      className={`${cls} inline-block rounded-full border-white/20 border-t-blue-400 animate-spin`}
    />
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
type BadgeVariant = "green" | "red" | "amber" | "blue" | "gray";
const BADGE_STYLES: Record<BadgeVariant, string> = {
  green: "bg-green-500/15 text-green-400 border border-green-500/25",
  red:   "bg-red-500/15 text-red-400 border border-red-500/25",
  amber: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  blue:  "bg-blue-500/15 text-blue-300 border border-blue-500/25",
  gray:  "bg-white/5 text-white/50 border border-white/10",
};

export function Badge({
  children,
  variant = "gray",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-[0.68rem] font-mono font-medium ${BADGE_STYLES[variant]}`}
    >
      {children}
    </span>
  );
}

// ─── Alert ────────────────────────────────────────────────────────────────────
type AlertVariant = "error" | "ok" | "info";
const ALERT_STYLES: Record<AlertVariant, string> = {
  error: "bg-red-500/10 border border-red-500/25 text-red-300",
  ok:    "bg-green-500/10 border border-green-500/25 text-green-300",
  info:  "bg-blue-500/10 border border-blue-500/25 text-blue-300",
};

export function Alert({
  children,
  variant = "info",
}: {
  children: React.ReactNode;
  variant?: AlertVariant;
}) {
  if (!children) return null;
  return (
    <div className={`mt-3 px-4 py-3 rounded-lg font-mono text-xs leading-relaxed ${ALERT_STYLES[variant]}`}>
      {children}
    </div>
  );
}

// ─── Button ───────────────────────────────────────────────────────────────────
type BtnVariant = "primary" | "ghost" | "danger" | "success";
const BTN_STYLES: Record<BtnVariant, string> = {
  primary: "bg-blue-500 hover:bg-blue-400 text-white disabled:bg-[#222840] disabled:text-white/30 disabled:cursor-not-allowed",
  ghost:   "bg-transparent border border-white/15 text-white/50 hover:text-white hover:border-blue-400 disabled:opacity-40 disabled:cursor-not-allowed",
  danger:  "bg-red-500/15 border border-red-500/30 text-red-400 hover:bg-red-500/25",
  success: "bg-green-500/15 border border-green-500/30 text-green-400 hover:bg-green-500/25",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled,
  loading,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  variant?: BtnVariant;
  size?: "sm" | "md";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const pad = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center gap-2 rounded-md font-head font-semibold tracking-wide transition-all duration-150 ${pad} ${BTN_STYLES[variant]} ${className}`}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({
  label,
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={id}
          className="text-[0.68rem] font-mono text-white/40 uppercase tracking-widest"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        {...props}
        className="bg-[#1c2235] border border-white/10 text-white rounded-md px-3 py-1.5 font-mono text-sm placeholder:text-white/20 focus:outline-none focus:border-blue-400 transition-colors"
      />
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({
  label,
  id,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={id}
          className="text-[0.68rem] font-mono text-white/40 uppercase tracking-widest"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        {...props}
        className="bg-[#1c2235] border border-white/10 text-white rounded-md px-3 py-1.5 font-mono text-sm focus:outline-none focus:border-blue-400 transition-colors cursor-pointer"
      >
        {children}
      </select>
    </div>
  );
}

// ─── KpiCard ──────────────────────────────────────────────────────────────────
type KpiColor = "default" | "green" | "red" | "amber" | "blue";
const KPI_VAL_STYLES: Record<KpiColor, string> = {
  default: "text-white",
  green:   "text-green-400",
  red:     "text-red-400",
  amber:   "text-amber-400",
  blue:    "text-blue-300",
};

export function KpiCard({
  label,
  value,
  unit,
  color = "default",
}: {
  label: string;
  value: string | number;
  unit?: string;
  color?: KpiColor;
}) {
  return (
    <div className="bg-[#1c2235] border border-white/8 rounded-lg p-4">
      <div className="text-[0.67rem] font-mono text-white/40 uppercase tracking-widest mb-1.5">
        {label}
      </div>
      <div className={`text-xl font-mono font-bold ${KPI_VAL_STYLES[color]}`}>
        {value}
        {unit && (
          <span className="text-xs font-normal text-white/30 ml-1">{unit}</span>
        )}
      </div>
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-[#1c2235] border border-white/8 rounded-xl p-5 ${className}`}
    >
      {children}
    </div>
  );
}

// ─── SectionHeader ────────────────────────────────────────────────────────────
export function SectionHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-head font-bold text-white tracking-tight">{title}</h2>
      {description && (
        <p className="text-[0.75rem] font-mono text-white/35 mt-1">{description}</p>
      )}
    </div>
  );
}

// ─── Loading state ────────────────────────────────────────────────────────────
export function LoadingRow({ cols }: { cols: number }) {
  return (
    <tr>
      <td
        colSpan={cols}
        className="py-10 text-center font-mono text-xs text-white/30"
      >
        <div className="flex items-center justify-center gap-3">
          <Spinner />
          <span>Loading data...</span>
        </div>
      </td>
    </tr>
  );
}

export function EmptyRow({ cols, message = "No data found" }: { cols: number; message?: string }) {
  return (
    <tr>
      <td colSpan={cols} className="py-10 text-center font-mono text-xs text-white/25">
        {message}
      </td>
    </tr>
  );
}

// ─── Table wrapper ────────────────────────────────────────────────────────────
export function TableWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/8">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  );
}

interface ThProps {
  children: React.ReactNode;
  right?: boolean;
}

export const Th: React.FC<ThProps> = ({ children, right }) => {
  return (
    <th
      className={`px-4 py-3 bg-[#222840] text-[0.67rem] font-mono text-white/35 uppercase tracking-widest whitespace-nowrap border-b border-white/8 font-medium ${right ? "text-right" : "text-left"}`}
    >
      {children}
    </th>
  );
};

interface TdProps {
  children: React.ReactNode;
  right?: boolean;
  mono?: boolean;
  className?: string;
}

export const Td: React.FC<TdProps> = ({ children, right, mono, className = "" }) => {
  return (
    <td
      className={`px-4 py-2.5 border-b border-white/5 text-white/80 whitespace-nowrap ${right ? "text-right" : ""} ${mono ? "font-mono text-xs" : ""} ${className}`}
    >
      {children}
    </td>
  );
};

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider() {
  return <hr className="border-white/8 my-4" />;
}
