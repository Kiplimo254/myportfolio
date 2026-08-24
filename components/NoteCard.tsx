import Link from "next/link";
import { Note } from "@/lib/content";

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  // Format date to be e.g. "Mar 12, 2026"
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="note-card border-hairline-b">
      <Link href={`/notes/${note.slug}`} className="note-card-link">
        <div className="note-card-header font-mono">
          <span className="note-tag">{note.tag}</span>
          <time dateTime={note.date} className="note-date">
            {formatDate(note.date)}
          </time>
        </div>
        <h3 className="note-title font-display">{note.title}</h3>
        <p className="note-excerpt font-body">{note.excerpt}</p>
      </Link>
    </article>
  );
}
