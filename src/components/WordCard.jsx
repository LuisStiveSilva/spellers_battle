import { speakWord, spellWord } from "../utils/speech";
import "./WordCard.css";

export default function WordCard({ label, word, isExtra }) {
  return (
    <div className={`word-card${isExtra ? " word-card--extra" : ""}`}>
      <span className="word-card__number">{isExtra ? label : `#${label}`}</span>
      <span className="word-card__word">{word}</span>
      <div className="word-card__actions">
        <button
          type="button"
          className="word-card__btn word-card__btn--speak"
          onClick={() => speakWord(word)}
          title="Escuchar la palabra"
        >
          🔊 Escuchar
        </button>
        <button
          type="button"
          className="word-card__btn word-card__btn--spell"
          onClick={() => spellWord(word)}
          title="Escuchar el deletreo"
        >
          🔤 Deletrear
        </button>
      </div>
    </div>
  );
}
