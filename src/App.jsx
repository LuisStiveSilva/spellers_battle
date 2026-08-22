import { useMemo, useState } from "react";
import { words, extraWords } from "./data/words";
import WordCard from "./components/WordCard";
import "./App.css";

const EXTRA_QUERY = /^extra\s*(\d+)?$/i;

function App() {
  const [query, setQuery] = useState("");

  const allWords = useMemo(() => {
    const main = words.map((word, index) => ({
      id: `main-${index}`,
      number: index + 1,
      label: String(index + 1),
      word,
      isExtra: false,
    }));
    const extra = extraWords.map((word, index) => ({
      id: `extra-${index}`,
      number: index + 1,
      label: `Extra ${index + 1}`,
      word,
      isExtra: true,
    }));
    return [...main, ...extra];
  }, []);

  const filteredWords = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return allWords;

    const extraMatch = term.match(EXTRA_QUERY);
    if (extraMatch) {
      const extraNumber = extraMatch[1];
      return allWords.filter(
        (item) =>
          item.isExtra && (!extraNumber || item.number === Number(extraNumber))
      );
    }

    if (/^\d+$/.test(term)) {
      return allWords.filter((item) => item.number === Number(term));
    }

    return allWords.filter((item) => item.word.toLowerCase().includes(term));
  }, [allWords, query]);

  return (
    <div className="app">
      <header className="app__header">
        <h1>🐝 Spelling Bee Practice</h1>
        <p>Busca una palabra, escúchala y practica su deletreo</p>
      </header>

      <div className="app__search">
        <input
          type="text"
          placeholder="Buscar por palabra, número o 'extra 1'..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            type="button"
            className="app__clear"
            onClick={() => setQuery("")}
          >
            ✕
          </button>
        )}
      </div>

      <p className="app__count">
        {filteredWords.length} de {allWords.length} palabras
      </p>

      <div className="app__list">
        {filteredWords.length === 0 ? (
          <p className="app__empty">No se encontró ninguna palabra.</p>
        ) : (
          filteredWords.map(({ id, label, word, isExtra }) => (
            <WordCard key={id} label={label} word={word} isExtra={isExtra} />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
