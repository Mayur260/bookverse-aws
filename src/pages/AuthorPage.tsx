import { Link, useParams } from "react-router-dom";
import { get } from "../services/authorService";
import { search } from "../services/bookService";
import { useAsync } from "../lib/hooks";
import BookLink from "../components/BookLink";
import { ErrorState, GridSkeleton } from "../components/States";

export default function AuthorPage() {
  const { id = "" } = useParams();
  const a = useAsync((s) => get(id, s), [id]);
  const name = a.data?.name;
  const w = useAsync(
    async (s) => (name ? search({ author: name }, s) : { books: [], total: 0 }),
    [name]
  );

  if (a.error) {
    return (
      <div className="wrap py-12">
        <ErrorState message={a.error} retry={a.retry} />
        <Link to="/authors" className="btn-ghost mt-4">
          All authors
        </Link>
      </div>
    );
  }

  document.title = `${name ?? "Author"} | TALE & TIMBER`;

  return (
    <div className="wrap py-12">
      {a.loading ? (
        <div className="card p-8 sm:p-12">
          <div className="h-12 w-1/2 animate-pulse rounded-xl bg-elevated" />
          <div className="mt-4 h-5 w-1/4 animate-pulse rounded bg-elevated" />
          <div className="mt-6 h-24 max-w-xl animate-pulse rounded-xl bg-elevated" />
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber/10 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber">
              Author Profile
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold text-alabaster md:text-6xl">
              {name}
            </h1>
            {a.data?.born && <p className="mt-2 text-sm text-pewter">Born {a.data.born}</p>}
            <p className="mt-6 max-w-2xl font-display text-xl leading-relaxed text-alabaster/90">
              {a.data?.note || "No biography is available for this author."}
            </p>
          </div>
        </div>
      )}

      <h2 className="h-section mt-16">Published works</h2>
      {w.loading ? (
        <GridSkeleton n={4} />
      ) : w.error ? (
        <ErrorState message={w.error} retry={w.retry} />
      ) : w.data?.books.length ? (
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {w.data.books.map((b) => (
            <li key={b.id}>
              <BookLink book={b} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm text-pewter">No works found in the catalogue.</p>
      )}
    </div>
  );
}
