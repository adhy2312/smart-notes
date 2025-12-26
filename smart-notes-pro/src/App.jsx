import React, { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";
import ThemeToggle from "./components/ThemeToggle";
import { generateSummary, generateTags, generateMood } from "./utils";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [dark, setDark] = useState(() => JSON.parse(localStorage.getItem("dark")) || false);
  // Show/hide AI-generated suggestions (summary/tags/mood)
  const [showAI, setShowAI] = useState(() => JSON.parse(localStorage.getItem("showAI")) ?? true);

  // Load notes
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes"));
    if (saved) setNotes(saved);
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("showAI", JSON.stringify(showAI));
  }, [showAI]);

  const addNote = (text) => {
    const note = {
      id: Date.now(),
      text,
      summary: generateSummary(text),
      tags: generateTags(text),
      mood: generateMood(text),
      pinned: false,
      created: Date.now(),
    };
    setNotes([note, ...notes]);
  };

  const updateNote = (id, newText) => {
    setNotes(
      notes.map((n) => (n.id === id ? { ...n, text: newText, summary: generateSummary(newText), tags: generateTags(newText), mood: generateMood(newText) } : n))
    );
  };

  const deleteNote = (id) => setNotes(notes.filter((n) => n.id !== id));

  const togglePin = (id) => setNotes(notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));

  const filtered = notes
    .filter((n) => [n.text, n.summary, n.tags.join(" ")].join(" ").toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return b.pinned - a.pinned;
      return sort === "newest" ? b.created - a.created : a.created - b.created;
    });

  return (
    <div className={dark ? "app dark" : "app"}>
      <div className="top">
        <div>
          <h1 className="brand">📝 Smart Notes Pro</h1>
          <p className="tagline">Capture ideas beautifully — now more colorful</p>
        </div>
        <div className="top-controls">
          <div className="ai-toggle">
            <label className="switch">
              <input type="checkbox" checked={showAI} onChange={(e) => setShowAI(e.target.checked)} />
              <span className="slider" />
            </label>
            <small className="ai-label">Suggestions</small>
          </div>

          <ThemeToggle dark={dark} setDark={setDark} />
        </div>
      </div>

      <NoteForm addNote={addNote} />

      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />

        <div className="sort">
          <label>Sort:</label>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="grid">
        {filtered.map((note) => (
          <NoteCard key={note.id} note={note} onDelete={deleteNote} onPin={togglePin} onUpdate={updateNote} search={search} showAI={showAI} />
        ))}
      </div>

      <footer className="footer">Saved locally in <code>localStorage</code> • No backend required</footer>
    </div>
  );
}