import React from "react";
import { generateSummary, generateTags, generateMood } from "../utils";

export default function NoteForm({ addNote }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = e.target.note.value.trim();
    if (!text) return;

    // Simple AI mock (kept in utils for parity with App)
    addNote(text);
    e.target.reset();
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <textarea name="note" placeholder="Write a note..." rows={4} />
      <div className="form-row">
        <button type="submit">➕ Add Note</button>
      </div>
    </form>
  );
}