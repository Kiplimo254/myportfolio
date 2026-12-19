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

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = NOTES.find((n) => n.slug === slug);
  if (!note) return {};

  return {
    title: note.title,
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
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="container note-article">
      <header className="note-article-header">
        <div className="note-article-meta">
          <Link href="/notes" className="section-link">
            All notes
          </Link>
          <span>·</span>
          <span>{note.tag}</span>
          <span>·</span>
          <time dateTime={note.date}>{formatDate(note.date)}</time>
        </div>
        <h1 className="note-article-title">{note.title}</h1>
      </header>

      <div className="note-prose">
        {note.body.split("\n\n").map((paragraph, index) => {
          if (paragraph.startsWith("### ")) {
            return <h3 key={index}>{paragraph.replace("### ", "")}</h3>;
          }

          if (paragraph.startsWith("```")) {
            const lines = paragraph.split("\n");
            const lang = lines[0].replace("```", "").trim();
            const codeContent = lines.slice(1, -1).join("\n");
            return (
              <pre key={index}>
                <code className={`language-${lang || "text"}`}>
                  {codeContent}
                </code>
              </pre>
            );
          }

          const parts = paragraph.split(/(`[^`]+`)/g);
          return (
            <p key={index}>
              {parts.map((part, partIndex) => {
                if (part.startsWith("`") && part.endsWith("`")) {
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
