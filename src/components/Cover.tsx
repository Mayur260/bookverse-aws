import { useState } from "react";
import type { Book } from "../data/books";

const PAL: [string, string][] = [
  ["#783F46", "#F8F6F1"],
  ["#1E293B", "#E2E8F0"],
  ["#312E81", "#E0E7FF"],
  ["#3F2E26", "#F5E6D3"],
  ["#1F3A3D", "#D1FAE5"],
  ["#2D2436", "#F3E8FF"]
];

const shadow =
  "shadow-[0_12px_30px_-10px_rgba(0,0,0,0.75),0_2px_6px_rgba(0,0,0,0.4)] ring-1 ring-white/15";

export default function Cover({ book, className = "" }: { book: Book; className?: string }) {
  const [broken, setBroken] = useState(false);
  const h = [...book.id].reduce((a, c) => a + c.charCodeAt(0), 0) % PAL.length;
  const bg = book.bg ?? PAL[h][0];
  const fg = book.fg ?? PAL[h][1];

  return (
    <div className={`[container-type:inline-size] ${className}`}>
      {book.coverUrl && !broken ? (
        <div className={`relative overflow-hidden rounded-xl bg-elevated ${shadow}`}>
          <img
            src={book.coverUrl}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            onError={() => setBroken(true)}
            className="aspect-[2/3] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/35 to-transparent" />
        </div>
      ) : (
        <div
          className={`relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden rounded-xl p-[10cqw] ${shadow}`}
          style={{ background: bg, color: fg }}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[6cqw] bg-gradient-to-r from-black/30 via-white/10 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.14),transparent_55%)]" />
          <div
            className="relative border-b pb-[5cqw] font-sans text-[5.2cqw] font-semibold uppercase tracking-widest opacity-90"
            style={{ borderColor: "currentColor" }}
          >
            {book.author}
          </div>
          <div className="relative line-clamp-5 font-display text-[13cqw] font-semibold leading-[1.06] tracking-tight">
            {book.title}
          </div>
        </div>
      )}
    </div>
  );
}
