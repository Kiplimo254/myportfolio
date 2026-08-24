import { NOTES } from "@/lib/content";
import NoteCard from "@/components/NoteCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Field Notes — Victor",
  description: "Short technical write-ups, diagnostics, deployment logs, and architecture decisions.",
};

export default function NotesIndex() {
  // Sort notes by date descending
  const sortedNotes = [...NOTES].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div>
      <header className="page-intro">
        <h1 className="page-title font-display">Notes</h1>
        <p className="page-subtitle font-body">
          Diagnostics, architecture decisions, and software operational logs. Framed as a working technical diary rather than polished marketing essays.
        </p>
      </header>

      <section className="notes-grid border-hairline-t" aria-label="Field notes listing">
        {sortedNotes.length > 0 ? (
          sortedNotes.map((note) => (
            <NoteCard key={note.slug} note={note} />
          ))
        ) : (
          <div className="empty-state font-mono border-hairline p-4">
            No notes found.
          </div>
        )}
      </section>
    </div>
  );
}
