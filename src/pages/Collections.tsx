import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { getBook } from "../data/books";
import { useCollections } from "../lib/collections";
import Cover from "../components/Cover";

const curated = [
  {
    name: "Dark rooms and long nights",
    note: "Gothic novels where houses and moors become characters.",
    ids: ["frankenstein", "dracula", "wuthering-heights", "dorian-gray"]
  },
  {
    name: "Short books for slow evenings",
    note: "Reflective reading you can finish in a few sittings.",
    ids: ["meditations", "walden", "alice"]
  },
  {
    name: "Voyages",
    note: "Journeys by sea and by mind.",
    ids: ["the-odyssey", "moby-dick", "great-expectations"]
  }
];

export default function Collections() {
  document.title = "Collections | TALE & TIMBER";
  const c = useCollections();
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const create = (e: FormEvent) => {
    e.preventDefault();
    c.create(name);
    setName("");
  };

  return (
    <div className="wrap py-12">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-amber">Shelves</p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-alabaster md:text-5xl">
          Collections
        </h1>
      </div>

      <section className="mt-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="h-section">Your lists</h2>
          <form
            onSubmit={create}
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/15 bg-surface p-1.5 pl-4 focus-within:border-amber"
          >
            <label htmlFor="cn" className="sr-only">
              New list name
            </label>
            <input
              id="cn"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name a new reading list"
              className="min-h-[40px] w-full bg-transparent text-sm text-alabaster outline-none placeholder:text-ash"
            />
            <button className="btn-primary min-h-[40px] shrink-0 px-4 text-xs">
              <Plus size={15} />
              Create list
            </button>
          </form>
        </div>

        <div className="mt-8 grid gap-6">
          {c.all.map((col) => (
            <div key={col.id} className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                {editing === col.id ? (
                  <form
                    className="flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      c.rename(col.id, draft);
                      setEditing(null);
                    }}
                  >
                    <label className="sr-only" htmlFor="rn">
                      List name
                    </label>
                    <input
                      id="rn"
                      autoFocus
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      className="min-h-[40px] rounded-full border border-amber/50 bg-obsidian px-4 text-sm text-alabaster outline-none"
                    />
                    <button className="btn-primary min-h-[40px]">Save</button>
                  </form>
                ) : (
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-2xl font-semibold text-alabaster">{col.name}</h3>
                    <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs font-semibold text-pewter">
                      {col.books.length}
                    </span>
                  </div>
                )}

                {col.id !== "wishlist" && editing !== col.id && (
                  <div className="flex gap-1 text-sm">
                    <button
                      className="min-h-[38px] rounded-full px-3 text-pewter transition-colors hover:bg-white/[0.06] hover:text-alabaster"
                      onClick={() => {
                        setEditing(col.id);
                        setDraft(col.name);
                      }}
                    >
                      Rename
                    </button>
                    <button
                      className="min-h-[38px] rounded-full px-3 text-pewter transition-colors hover:bg-rose-500/10 hover:text-rose-300"
                      onClick={() => c.del(col.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              {col.books.length === 0 ? (
                <p className="mt-4 text-sm text-pewter">
                  Empty. Open a book and use Add to {col.id === "wishlist" ? "wishlist" : "collection"}.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-white/10">
                  {col.books.map((b) => (
                    <li key={b.id} className="flex items-center gap-4 py-3">
                      <Link
                        to={`/book/${b.id}`}
                        className="group flex min-w-0 flex-1 items-center gap-4"
                      >
                        <Cover book={b} className="w-10 shrink-0" />
                        <span className="min-w-0">
                          <span className="block truncate font-display text-lg font-medium text-alabaster transition-colors group-hover:text-amber">
                            {b.title}
                          </span>
                          <span className="block truncate text-sm text-pewter">{b.author}</span>
                        </span>
                      </Link>
                      <button
                        className="flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-sm text-pewter transition-colors hover:bg-rose-500/10 hover:text-rose-300"
                        onClick={() => c.removeBook(col.id, b.id)}
                      >
                        <Trash2 size={14} />
                        <span>Remove</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="h-section">Curated by TALE & TIMBER</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {curated.map((k) => (
            <div key={k.name} className="card flex flex-col justify-between p-6">
              <div>
                <div className="flex gap-3">
                  {k.ids.slice(0, 3).map((id) => {
                    const b = getBook(id)!;
                    return (
                      <Link
                        key={id}
                        to={`/book/${id}`}
                        className="w-1/3 transition-transform duration-300 hover:-translate-y-1"
                        aria-label={b.title}
                      >
                        <Cover book={b} />
                      </Link>
                    );
                  })}
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-alabaster">{k.name}</h3>
                <p className="mt-1.5 text-sm text-pewter">{k.note}</p>
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-ash">
                {k.ids.map((id) => getBook(id)!.title).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
