import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiTrash2 } from "react-icons/fi";
import { answerQuestion, type BrainAnswer } from "./data/brain";
import { Glyph } from "./Apps";
import "./extras.css";

const SUGGESTIONS = [
  "Who is Abdul?",
  "What are his skills?",
  "Does he know Python?",
  "Tell me about IntentPay",
  "How many projects has he built?",
  "How can I contact him?",
];

export default function Ask() {
  const [turns, setTurns] = useState<{ q: string; a: BrainAnswer }[]>([]);
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const last = useRef<HTMLDivElement>(null);
  useEffect(() => {
    last.current?.scrollIntoView({ block: "nearest" });
  }, [turns]);
  const ask = (q: string) => {
    if (!q.trim()) return;
    setTurns((current) => [...current, { q, a: answerQuestion(q) }]);
    setDraft("");
    input.current?.focus({ preventScroll: true });
  };
  return (
    <section className="ask">
      <div className="ask-head">
        <Glyph name="chat" />
        <h1>NotGemini</h1>
        {turns.length > 0 && (
          <button
            className="icon"
            aria-label="Clear conversation"
            onClick={() => {
              setTurns([]);
              input.current?.focus();
            }}
          >
            <FiTrash2 />
          </button>
        )}
      </div>
      <p className="ask-note">
        A tiny local AI trained on this very website — his projects, résumé, certificates and galleries.
        Questions stay in this tab; nothing leaves your browser.
      </p>
      {!turns.length && (
        <div className="ask-intro">
          <h2>What would you like to explore?</h2>
          <div>
            {SUGGESTIONS.map((q) => (
              <button key={q} onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
      <div aria-live="polite" className="turns">
        {turns.map(({ q, a }, i) => (
          <div key={i} ref={i === turns.length - 1 ? last : undefined}>
            <p className="question">{q}</p>
            <p>{a.body}</p>
            <div>
              {a.links.map((l) => (
                <a key={l.title + l.path} href={l.path}>
                  {l.title} ↗
                </a>
              ))}
            </div>
            {a.followUps && a.followUps.length > 0 && (
              <div className="followups">
                {a.followUps.map((f) => (
                  <button key={f} onClick={() => ask(f)}>
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
        className="ask-form"
      >
        <input
          maxLength={200}
          ref={input}
          aria-label="Ask about Abdul"
          placeholder="Ask about Abdul, his projects, skills…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" aria-label="Ask" className="icon" disabled={!draft.trim()}>
          <FiArrowUp />
        </button>
      </form>
    </section>
  );
}
