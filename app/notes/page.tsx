import { NOTES } from "@/lib/content";
import NoteCard from "@/components/NoteCard";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Technical notes, diagnostics and architecture write-ups from Kiplimo Labs.",
};

export default function NotesIndex() {
  const sortedNotes = [...NOTES].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="container" style={{ paddingBottom: "var(--section-pad)" }}>
      <header className="page-header">
        <div className="section-header" style={{ marginBottom: "1rem" }}>
          <h1 className="page-title">Journal</h1>
          <Link href="/rss.xml" className="section-link">
            RSS feed
          </Link>
        </div>
        <p className="page-subtitle">
          Technical write-ups, diagnostics and architecture decisions.
        </p>
      </header>

      <section className="notes-list" aria-label="Journal posts">
        {sortedNotes.length > 0 ? (
          sortedNotes.map((note) => <NoteCard key={note.slug} note={note} />)
        ) : (
          <p className="prose" style={{ padding: "2rem 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            No journal posts published yet.
          </p>
        )}
      </section>
    </div>
  );
}
