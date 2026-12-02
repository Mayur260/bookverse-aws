import { Link, useParams } from "react-router-dom";
import { Bookmark, Heart, User } from "lucide-react";
import { books } from "../data/books";
import { get } from "../services/bookService";
import { useAsync } from "../lib/hooks";
import { STATUSES, Status, useLibrary } from "../lib/library";
import { useCollections } from "../lib/collections";
import BookLink from "../components/BookLink";
import Cover from "../components/Cover";
import { ErrorState } from "../components/States";

export default function BookPage() {
  const { id = "" } = useParams();
  const { data: book, error, loading, retry } = useAsync((s) => get(id, s), [id]);
  const lib = useLibrary();
  const cols = useCollections();

  if (loading) {
    return (
      <div className="wrap py-12" aria-busy="true">
        <div className="card grid gap-10 p-8 md:grid-cols-[300px_1fr] md:p-12">
          <div className="mx-auto aspect-[2/3] w-56 animate-pulse rounded-xl bg-elevated md:w-full" />
          <div className="space-y-4">
            <div className="h-6 w-28 animate-pulse rounded-full bg-elevated" />
            <div className="h-12 w-3/4 animate-pulse rounded-xl bg-elevated" />
            <div className="h-5 w-1/3 animate-pulse rounded bg-elevated" />
            <div className="h-32 animate-pulse rounded-xl bg-elevated" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="wrap py-12">
        <ErrorState message={error ?? "This book could not be found."} retry={retry} />
        <Link to="/explore" className="btn-ghost mt-4">
          Back to Explore
        </Link>
      </div>
    );
  }

  document.title = `${book.title} | TALE & TIMBER`;
  const status = lib.shelf[book.id]?.status;
  const wish = cols.all.find((c) => c.id === "wishlist");
  const inWish = !!wish?.books.some((b) => b.id === book.id);
  const related =
    book.source === "mock"
      ? books.filter((b) => b.genre === book.genre && b.id !== book.id).slice(0, 4)
      : [];
  const facts = [
    ["Publisher", book.publisher],
    ["Pages", book.pages],
    ["ISBN", book.isbn?.slice(0, 2).join(", ")],
    ["Rating", book.rating ? `${book.rating} (${book.ratingsCount ?? 0} ratings)` : undefined]
  ].filter(([, v]) => v);

  return (
    <div className="wrap py-12">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-8 shadow-2xl sm:p-12">
        <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-amber/10 blur-3xl" />

        <div className="relative grid gap-10 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] md:gap-14">
          <Cover book={book} className="mx-auto w-56 md:w-full" />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber">
                {book.genre}
              </span>
              {book.year && (
                <span className="rounded-full border border-white/10 bg-obsidian/70 px-3 py-1 text-xs font-medium text-pewter">
                  {book.year}
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-alabaster md:text-6xl">
              {book.title}
            </h1>
            <p className="mt-2 text-lg font-medium text-pewter">{book.author}</p>

            <p className="mt-6 max-w-2xl font-display text-xl leading-relaxed text-alabaster/90">
              {book.blurb || "No description is available for this edition."}
            </p>

            {facts.length > 0 && (
              <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                {facts.map(([k, v]) => (
                  <div
                    key={k as string}
                    className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-ash">
                      {k}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-alabaster">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {book.subjects && (
              <p className="mt-5 max-w-2xl text-sm text-pewter">{book.subjects.join(", ")}</p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              {status ? (
                <>
                  <label className="flex items-center gap-2 text-sm text-pewter">
                    Status
                    <select
                      value={status}
                      onChange={(e) => lib.set(book, e.target.value as Status)}
                      className="min-h-[44px] rounded-full border border-amber/40 bg-obsidian px-4 text-sm font-medium text-alabaster outline-none focus:border-amber"
                    >
                      {STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <button className="btn-ghost" onClick={() => lib.remove(book.id)}>
                    Remove from library
                  </button>
                </>
              ) : (
                <button className="btn-primary" onClick={() => lib.set(book, "Want to Read")}>
                  <Bookmark size={16} />
                  Add to library
                </button>
              )}

              <button
                className="btn-ghost"
                onClick={() => (inWish ? cols.removeBook("wishlist", book.id) : cols.add("wishlist", book))}
                aria-pressed={inWish}
              >
                <Heart size={16} className={inWish ? "fill-amber text-amber" : ""} />
                {inWish ? "Remove from wishlist" : "Add to wishlist"}
              </button>

              <select
                aria-label="Add to a collection"
                value=""
                onChange={(e) => e.target.value && cols.add(e.target.value, book)}
                className="min-h-[44px] rounded-full border border-white/15 bg-obsidian px-4 text-sm text-alabaster outline-none focus:border-amber"
              >
                <option value="">Add to collection</option>
                {cols.all
                  .filter((c) => c.id !== "wishlist")
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>

              <Link
                to={`/authors${
                  book.source === "mock"
                    ? "/" +
                      book.author
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")
                    : `?q=${encodeURIComponent(book.author)}`
                }`}
                className="btn-ghost"
              >
                <User size={16} />
                Explore author
              </Link>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="h-section">More in {book.genre}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((b) => (
              <li key={b.id}>
                <BookLink book={b} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
