import React from "react";
import { createRoot } from "react-dom/client";
import { marked } from "marked";

type Note = { id: string; markdown: string };

const NOTES: Note[] = [
  { id: "rel-2026-05", markdown: "## Release notes\n\n- Faster dashboards\n- New filters" },
  { id: "ops", markdown: "## Ops\n\nNo incidents this week." },
];

function NoteCard({ note }: { note: Note }): JSX.Element {
  const html = marked.parse(note.markdown) as string;
  return (
    <article
      key={note.id}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function Dashboard(): JSX.Element {
  return (
    <section>
      {NOTES.map((n) => (
        <NoteCard key={n.id} note={n} />
      ))}
    </section>
  );
}

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(<Dashboard />);
}
