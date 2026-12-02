import type { ReactNode } from "react";
import { AlertCircle, BookX } from "lucide-react";

export const GridSkeleton = ({ n = 8 }: { n?: number }) => (
  <ul
    className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    aria-busy="true"
    aria-label="Loading"
  >
    {Array.from({ length: n }, (_, i) => (
      <li key={i} className="rounded-2xl border border-white/5 bg-surface/50 p-2.5">
        <div className="aspect-[2/3] animate-pulse rounded-xl bg-elevated" />
        <div className="mt-3.5 h-4 w-3/4 animate-pulse rounded bg-elevated" />
        <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-elevated" />
      </li>
    ))}
  </ul>
);

export const ErrorState = ({ message, retry }: { message: string; retry?: () => void }) => (
  <div
    className="mt-12 max-w-lg rounded-2xl border border-rose-500/30 bg-rose-950/20 p-6"
    role="alert"
  >
    <div className="flex items-center gap-3 text-rose-300">
      <AlertCircle size={22} />
      <h2 className="font-display text-2xl text-alabaster">Could not load this</h2>
    </div>
    <p className="mt-2 text-sm text-pewter">{message}</p>
    {retry && (
      <button className="btn-primary mt-6" onClick={retry}>
        Try again
      </button>
    )}
  </div>
);

export const Empty = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="mt-12 max-w-lg rounded-2xl border border-white/10 bg-surface/60 p-8">
    <BookX size={28} className="text-amber" />
    <h2 className="mt-4 font-display text-2xl text-alabaster">{title}</h2>
    <div className="mt-2 text-sm text-pewter">{children}</div>
  </div>
);
