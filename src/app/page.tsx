"use client";

import { useState } from "react";

type WordData = {
  word: string;
  meaning: string;
  partOfSpeech: string;
};

const DICTIONARY: WordData[] = [
  { word: "apple", meaning: "A fruit that is round and typically red or green.", partOfSpeech: "noun" },
  { word: "run", meaning: "To move swiftly on foot.", partOfSpeech: "verb" },
  { word: "beautiful", meaning: "Pleasing the senses or mind aesthetically.", partOfSpeech: "adjective" },
  { word: "learn", meaning: "To gain knowledge or skills through study or experience.", partOfSpeech: "verb" },
  { word: "book", meaning: "A set of pages bound together containing written or printed material.", partOfSpeech: "noun" },
];

export default function DictionaryApp() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<WordData | null>(null);
  const [message, setMessage] = useState("");

  function handleSearch() {
    if (!search.trim()) {
      setMessage("❌ Please enter a word!");
      setResult(null);
      return;
    }

    const found = DICTIONARY.find((w) => w.word.toLowerCase() === search.toLowerCase());
    if (found) {
      setResult(found);
      setMessage("");
    } else {
      setResult(null);
      setMessage("❌ Word not found in dictionary.");
    }

    setSearch("");
  }

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        background: "#f0f9ff",
        padding: 30,
      }}
    >
      <header
        style={{
          textAlign: "center",
          padding: 16,
          border: "3px solid #2563eb",
          borderRadius: 12,
          background: "white",
          marginBottom: 20,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: "bold", color: "#1e3a8a" }}>
          📖 Dictionary App
        </h1>
        <p style={{ color: "#374151" }}>Search words and see their meanings instantly</p>
      </header>

      <section
        style={{
          maxWidth: 500,
          margin: "0 auto",
          padding: 20,
          background: "white",
          border: "2px solid #93c5fd",
          borderRadius: 12,
          textAlign: "center",
        }}
      >
        <input
          type="text"
          placeholder="Enter a word"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 10,
            width: "70%",
            borderRadius: 8,
            border: "2px solid #2563eb",
            marginBottom: 12,
          }}
        />
        <div>
          <button
            onClick={handleSearch}
            style={{
              padding: "10px 16px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Search
          </button>
        </div>

        {message && (
          <div style={{ marginTop: 14, fontWeight: "bold", color: "#ef4444" }}>{message}</div>
        )}

        {result && (
          <div
            style={{
              marginTop: 20,
              padding: 14,
              border: "2px solid #2563eb",
              borderRadius: 10,
              background: "#f9fafb",
            }}
          >
            <h3 style={{ margin: 0, fontWeight: "bold", color: "#1e3a8a" }}>{result.word}</h3>
            <p style={{ margin: 6, fontStyle: "italic", color: "#2563eb" }}>
              Part of Speech: {result.partOfSpeech}
            </p>
            <p style={{ margin: 0, color: "#111827" }}>{result.meaning}</p>
          </div>
        )}
      </section>
    </main>
  );
}
