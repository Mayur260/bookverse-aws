import { Link } from "react-router-dom";
import type { Book } from "../data/books";
import Cover from "./Cover";

export default function BookLink({ book }: { book: Book }) {
  return (
    <Link
      to={`/book/${book.id}`}
      className="group block rounded-2xl border border-transparent p-2.5 transition-all duration-300 hover:border-white/10 hover:bg-surface/80"
      aria-label={`${book.title} by ${book.author}`}
    >
      <Cover
        book={book}
        className="transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
      />
      <div className="mt-3.5 px-0.5">
        <div className="line-clamp-1 font-display text-base font-medium leading-snug text-alabaster transition-colors group-hover:text-amber">
          {book.title}
        </div>
        <div className="mt-0.5 line-clamp-1 text-xs text-pewter">
          {book.author}
          {book.year ? ` · ${book.year}` : ""}
        </div>
      </div>
    </Link>
  );
}
