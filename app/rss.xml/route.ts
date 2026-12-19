import { NOTES } from "@/lib/content";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = "https://kiplimolabs.com";
  const sortedNotes = [...NOTES].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const itemsXml = sortedNotes
    .map(
      (note) => `    <item>
      <title>${escapeXml(note.title)}</title>
      <link>${baseUrl}/notes/${note.slug}</link>
      <guid>${baseUrl}/notes/${note.slug}</guid>
      <pubDate>${new Date(note.date).toUTCString()}</pubDate>
      <description>${escapeXml(note.excerpt)}</description>
    </item>`
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Kiplimo Labs Journal</title>
    <link>${baseUrl}/notes</link>
    <description>Technical notes, diagnostics and architecture write-ups from Kiplimo Labs.</description>
    <language>en-ke</language>
${itemsXml}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
