import { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { search } from "../services/authorService";
import { useAsync, useDebounced } from "../lib/hooks";
import { Empty, ErrorState } from "../components/States";

export default function Authors() {
  document.title = "Authors | TALE & TIMBER";
  const [q, setQ] = useState(new URLSearchParams(location.search).get("q") ?? "");
  const dq = useDebounced(q);
  const { data, error, loading, retry } = useAsync((s) => search(dq, s), [dq]);

  return (
    <div className="wrap py-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber">Writers</p>
          <h1 className="mt-1 font-display text-4xl font-semibold text-alabaster md:text-5xl">
            Authors
          </h1>
        </div>

        <div
          role="search"
          className="flex w-full max-w-md items-center gap-3 rounded-full border border-white/15 bg-surface px-4 focus-within:border-amber"
        >
          <Search size={18} className="shrink-0 text-pewter" aria-hidden="true" />
          <label htmlFor="aq" className="sr-only">
            Search authors
          </label>
          <input
            id="aq"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search authors by name"
            className="min-h-[46px] w-full bg-transparent text-sm text-alabaster outline-none placeholder:text-ash"
          />
        </div>
      </div>

      {error ? (
        <ErrorState message={error} retry={retry} />
      ) : loading ? (
        <p className="mt-10 text-sm text-pewter" aria-busy="true">
          Searching authors...
        </p>
      ) : !data?.length ? (
        <Empty title="No authors found">Try a different spelling.</Empty>
      ) : (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((a) => (
            <li key={a.id}>
              <Link
                to={`/authors/${a.id}`}
                className="group card flex h-full flex-col justify-between p-6 transition-all hover:border-amber/40 hover:bg-elevated"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber/15 font-display text-base font-semibold text-amber ring-1 ring-amber/30">
                      {a.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-alabaster transition-colors group-hover:text-amber">
                      {a.name}
                    </h2>
                  </div>
                  <p className="mt-4 text-xs font-medium text-pewter">
                    {[a.born && `Born ${a.born}`, a.works ? `${a.works} works` : "", a.topWork && `Known for ${a.topWork}`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  {a.note && <p className="mt-2 text-sm leading-relaxed text-ash">{a.note}</p>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
