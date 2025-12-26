import React, { useState } from "react";
import { escapeRegExp } from "../utils";

export default function NoteCard({ note, onDelete, onPin, onUpdate, search, showAI = true }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(note.text);

  const highlight = (text) => {
    if (!search) return text;
    const s = escapeRegExp(search);
    const regex = new RegExp(`(${s})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
  };

  const save = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onUpdate(note.id, trimmed);
    setEditing(false);
  };

  const paletteClass = `palette-${Math.abs(note.id) % 6}`;

  return (
    <div className={`${note.pinned ? "card pinned" : "card"} ${paletteClass}`}>
      <div className="card-head">
        <div className="meta">
          <small>{new Date(note.created).toLocaleString()}</small>
          <div className="tags">
            {showAI && note.tags && note.tags.map((t) => (
              <span key={t} className="tag-chip">{t}</span>
            ))}
          </div>
        </div>
        <div className="actions">
          <button title="Pin" onClick={() => onPin(note.id)}>{note.pinned ? "📌" : "📍"}</button>
        </div>
      </div>

      {editing ? (
        <div>
          <textarea value={value} onChange={(e) => setValue(e.target.value)} rows={4} />
          <div className="row">
            <button onClick={save}>Save</button>
            <button className="muted" onClick={() => { setEditing(false); setValue(note.text); }}>Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <p className="text" dangerouslySetInnerHTML={{ __html: highlight(note.text) }} />
          {showAI ? (
            <small className="summary">{note.summary}</small>
          ) : null}
        </div>
      )}

      <div className="card-foot">
        {showAI ? <div className="mood">Mood: {note.mood}</div> : null}
        <div className="row">
          <button onClick={() => setEditing(!editing)}>{editing ? "✏️" : "Edit"}</button>
          <button className="danger" onClick={() => onDelete(note.id)}>🗑 Delete</button>
        </div>
      </div>
    </div>
  );
}