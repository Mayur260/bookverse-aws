import { useState } from "react";
import { Link } from "react-router-dom";
import { BookMarked, Search, Trash2 } from "lucide-react";
import { STATUSES, Status, useLibrary } from "../lib/library";
import Cover from "../components/Cover";

export default function Library() {
  document.title = "My Library | TALE & TIMBER";
  const { shelf, set, remove } = useLibrary();
  const [q, setQ] = useState("");
  const all = Object.values(shelf);
  const items = all.filter(({ book: b }) =>
    `${b.title} ${b.author}`.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <div className="wrap py-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber">Personal Shelf</p>
          <h1 className="mt-1 font-display text-4xl font-semibold text-alabaster md:text-5xl">
            My Library
          </h1>
        </div>
        {all.length > 0 && (
          <div className="flex w-full max-w-md items-center gap-3 rounded-full border border-white/15 bg-surface px-4 focus-within:border-amber">
            <Search size={18} className="shrink-0 text-pewter" aria-hidden="true" />
            <label htmlFor="lq" className="sr-only">
              Search your library
            </label>
            <input
              id="lq"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search your library"
              className="min-h-[46px] w-full bg-transparent text-sm text-alabaster outline-none placeholder:text-ash"
            />
          </div>
        )}
      </div>

      {all.length === 0 ? (
        <div className="card mt-10 max-w-lg p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber/15 text-amber ring-1 ring-amber/30">
            <BookMarked size={22} />
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-alabaster">
            Your shelf is empty
          </h2>
          <p className="mt-2 text-sm text-pewter">
            Open any book and choose Add to library. It is saved in this browser.
          </p>
          <Link to="/explore" className="btn-primary mt-6">
            Explore books
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATUSES.map((s) => {
              const count = all.filter((i) => i.status === s).length;
              return (
                <div key={s} className="card p-4">
                  <div className="text-xs font-medium text-pewter">{s}</div>
                  <div className="mt-1 font-display text-3xl font-semibold text-alabaster">{count}</div>
                </div>
              );
            })}
          </div>

          {STATUSES.map((s) => {
            const group = items.filter((i) => i.status === s);
            if (!group.length) return null;
            return (
              <section key={s} className="mt-12">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h2 className="font-display text-2xl font-semibold text-alabaster">{s}</h2>
                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold text-pewter">
                    {group.length}
                  </span>
                </div>
                <ul className="mt-4 grid gap-3">
                  {group.map(({ book: b }) => (
                    <li
                      key={b.id}
                      className="card flex flex-wrap items-center gap-4 p-4 transition-colors hover:border-white/20"
                    >
                      <Link
                        to={`/book/${b.id}`}
                        className="group flex min-w-0 flex-1 items-center gap-4"
                      >
                        <Cover book={b} className="w-12 shrink-0" />
                        <span className="min-w-0">
                          <span className="block truncate font-display text-lg font-semibold text-alabaster transition-colors group-hover:text-amber">
                            {b.title}
                          </span>
                          <span className="block truncate text-sm text-pewter">{b.author}</span>
                        </span>
                      </Link>
                      <select
                        aria-label={`Status for ${b.title}`}
                        value={s}
                        onChange={(e) => set(b, e.target.value as Status)}
                        className="min-h-[40px] rounded-full border border-white/15 bg-obsidian px-4 text-sm text-alabaster outline-none focus:border-amber"
                      >
                        {STATUSES.map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                      <button
                        className="flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-sm text-pewter transition-colors hover:bg-rose-500/10 hover:text-rose-300"
                        onClick={() => remove(b.id)}
                      >
                        <Trash2 size={15} />
                        <span>Remove</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          {items.length === 0 && (
            <p className="mt-10 text-sm text-pewter">Nothing in your library matches that search.</p>
          )}
        </>
      )}
    </div>
  );
}
