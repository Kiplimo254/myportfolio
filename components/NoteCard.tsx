import Link from "next/link";
import { Note } from "@/lib/content";

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="note-row">
      <Link href={`/notes/${note.slug}`} className="note-row-link">
        <div className="note-row-meta">
          <span>{note.tag}</span>
          <span>·</span>
          <time dateTime={note.date}>{formatDate(note.date)}</time>
        </div>
        <h2 className="note-row-title">{note.title}</h2>
        <p className="note-row-excerpt">{note.excerpt}</p>
      </Link>
    </article>
  );
}
