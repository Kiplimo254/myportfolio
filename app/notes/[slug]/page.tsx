import { NOTES } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NOTES.map((note) => ({
    slug: note.slug,
  }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = NOTES.find((n) => n.slug === slug);
  if (!note) return {};

  return {
    title: `${note.title} — Victor's Notes`,
    description: note.excerpt,
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = NOTES.find((n) => n.slug === slug);

  if (!note) {
    notFound();
  }

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="note-page">
      <header className="note-header">
        <div className="note-meta-row font-mono">
          <Link href="/notes" className="section-link">
            {"[<-] All Notes"}
          </Link>
          <span className="separator">·</span>
          <span className="note-detail-tag">{note.tag}</span>
          <span className="separator">·</span>
          <time dateTime={note.date}>{formatDate(note.date)}</time>
        </div>
        <h1 className="note-detail-title font-display">{note.title}</h1>
      </header>

      {/* Note Body */}
      <div className="note-body-prose font-body">
        {/* Simple markdown-like processing since body is plain text with markdown elements */}
        {note.body.split('\n\n').map((paragraph, index) => {
          // If paragraph is a heading
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={index} className="font-display">
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          
          // If paragraph is a code block
          if (paragraph.startsWith('```')) {
            const lines = paragraph.split('\n');
            const lang = lines[0].replace('```', '').trim();
            const codeContent = lines.slice(1, -1).join('\n');
            return (
              <pre key={index}>
                <code className={`language-${lang || 'text'}`}>{codeContent}</code>
              </pre>
            );
          }

          // Normal paragraph with inline code highlighting
          const parts = paragraph.split(/(`[^`]+`)/g);
          return (
            <p key={index}>
              {parts.map((part, partIndex) => {
                if (part.startsWith('`') && part.endsWith('`')) {
                  return <code key={partIndex}>{part.slice(1, -1)}</code>;
                }
                return part;
              })}
            </p>
          );
        })}
      </div>
    </article>
  );
}
