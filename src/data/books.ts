export interface Book {
  id: string; source: "mock" | "openlibrary" | "googlebooks"; title: string; author: string; year?: number; genre: string;
  blurb: string; bg?: string; fg?: string; coverUrl?: string; publisher?: string; pages?: number;
  isbn?: string[]; subjects?: string[]; rating?: number; ratingsCount?: number;
}
// Original sample catalogue. Covers are generated typographically (no external images).
const raw: Omit<Book, "source">[] = [
  { id: "lanterns-at-low-tide", title: "Lanterns at Low Tide", author: "Mira Bellweather", year: 2024, genre: "Classics", bg: "#783F46", fg: "#F8F6F1", blurb: "On a quiet island, a mapmaker discovers that the lights along the shore are guiding someone home." },
  { id: "the-glass-garden", title: "The Glass Garden", author: "Rowan Ashford", year: 2022, genre: "Gothic", bg: "#24231F", fg: "#DDD5C8", blurb: "A botanist inherits a greenhouse where every plant seems to remember the family that left it behind." },
  { id: "north-of-the-compass", title: "North of the Compass", author: "Elias Wren", year: 2021, genre: "Adventure", bg: "#DDD5C8", fg: "#24231F", blurb: "A runaway cartographer crosses uncharted seas to find the crew who vanished with his sister." },
  { id: "a-house-for-the-rain", title: "A House for the Rain", author: "Nell Arden", year: 2023, genre: "Classics", bg: "#CFC5B7", fg: "#783F46", blurb: "Returning to her mountain village, Iona must decide whether to restore her family's old inn or let it go." },
  { id: "the-hollow-bell", title: "The Hollow Bell", author: "Silas Crowe", year: 2020, genre: "Gothic", bg: "#5A2C33", fg: "#EAE5DC", blurb: "Each midnight, a bell rings from the abandoned chapel, though its tower has stood empty for a century." },
  { id: "porcelain-summer", title: "Porcelain Summer", author: "Ada Finch", year: 2024, genre: "Gothic", bg: "#EAE5DC", fg: "#24231F", blurb: "An artist returns to the seaside studio where her mentor's unfinished portrait waits beneath a sheet." },
  { id: "the-long-way-home", title: "The Long Way Home", author: "Theo March", year: 2019, genre: "Classics", bg: "#77766F", fg: "#F8F6F1", blurb: "A young baker inherits a train ticket and a list of strangers who once changed his grandfather's life." },
  { id: "moorland-song", title: "Moorland Song", author: "Elowen Hart", year: 2022, genre: "Gothic", bg: "#3A3732", fg: "#CFC5B7", blurb: "Two neighboring families reckon with an old promise as storms gather over the moors." },
  { id: "isles-of-the-sky", title: "Isles of the Sky", author: "Juniper Vale", year: 2023, genre: "Mythology", bg: "#783F46", fg: "#DDD5C8", blurb: "A young navigator follows a constellation said to lead to the floating islands of legend." },
  { id: "notes-for-a-quieter-life", title: "Notes for a Quieter Life", author: "Arun Dev", year: 2021, genre: "Philosophy", bg: "#F8F6F1", fg: "#783F46", blurb: "A collection of reflections on attention, patience and finding room to think in a busy world." },
  { id: "where-the-pines-begin", title: "Where the Pines Begin", author: "Willa Moss", year: 2018, genre: "Nature", bg: "#AAA49A", fg: "#24231F", blurb: "A field journal from a lakeside cabin, tracing the small changes that make a place feel like home." },
  { id: "the-clockwork-fox", title: "The Clockwork Fox", author: "Pip Rowan", year: 2024, genre: "Fantasy", bg: "#EAE5DC", fg: "#783F46", blurb: "A curious apprentice follows a brass fox through a city where every clock keeps a different time." }
];
export const books: Book[] = raw.map((b) => ({ ...b, source: "mock" as const }));
export const genres = ["Classics", "Gothic", "Adventure", "Philosophy", "Nature", "Fantasy", "Mythology"];
export const authors = [
  { name: "Mira Bellweather", note: "Writes quiet mysteries about coastal towns, old maps and second chances." },
  { name: "Rowan Ashford", note: "Creates atmospheric stories where houses and gardens keep their own secrets." },
  { name: "Nell Arden", note: "Writes about close-knit communities, family history and the meaning of home." },
  { name: "Juniper Vale", note: "Dreams up adventurous journeys through folklore-inspired worlds." }
];
export const getBook = (id?: string) => books.find((b) => b.id === id);
export const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const byAuthor = (name: string) => books.filter((b) => b.author === name);
