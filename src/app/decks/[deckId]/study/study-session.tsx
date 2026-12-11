"use client";

import { useEffect, useRef, useState } from "react";
import type { Card } from "../../../../server/cards";
import type { Grade } from "../../../../study/leitner";
import { saveStudyGrade } from "./actions";

type Attempt = { grade: Grade; submission: string };

export function StudySession({ deckId, initialCards }: { deckId: string; initialCards: Card[] }) {
  const [cards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [retry, setRetry] = useState<Attempt | null>(null);
  const [stale, setStale] = useState(false);
  const inFlight = useRef(false);
  const cardHeading = useRef<HTMLHeadingElement>(null);
  const card = cards[index];

  useEffect(() => {
    cardHeading.current?.focus();
  }, [index, revealed]);

  async function submit(attempt: Attempt) {
    if (!card || inFlight.current) return;

    inFlight.current = true;
    setSaving(true);
    try {
      const result = await saveStudyGrade({
        ...attempt,
        deckId,
        cardId: card.id,
        revision: card.grade_revision,
      });

      if (result === "saved") {
        setIndex(index + 1);
        setRevealed(false);
        setRetry(null);
      } else if (result === "stale") {
        setStale(true);
      } else {
        setRetry(attempt);
      }
    } catch {
      setRetry(attempt);
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }

  if (!card) {
    return (
      <section className="study-card">
        <h2 ref={cardHeading} tabIndex={-1}>Session complete</h2>
        <p>{cards.length === 1 ? "You reviewed 1 card." : `You reviewed ${cards.length} cards.`}</p>
      </section>
    );
  }

  return (
    <section className="study-session" aria-label="Study session">
      <p className="study-progress">Card {index + 1} of {cards.length}</p>
      <div className="study-card">
        <h2 ref={cardHeading} tabIndex={-1}>{revealed ? "Answer" : "Question"}</h2>
        <p className="study-text">{revealed ? card.back : card.front}</p>
      </div>
      {!revealed ? (
        <button type="button" onClick={() => setRevealed(true)}>Reveal answer</button>
      ) : stale ? (
        <p role="alert">This card was updated in another session. Go back to the deck to start again.</p>
      ) : retry ? (
        <div className="study-retry">
          <p role="alert">Couldn’t save your grade. Try again.</p>
          <button type="button" disabled={saving} onClick={() => void submit(retry)}>
            {saving ? "Saving…" : "Retry save"}
          </button>
        </div>
      ) : (
        <div className="study-controls" aria-busy={saving}>
          <button
            type="button"
            disabled={saving}
            onClick={() => void submit({ grade: "correct", submission: crypto.randomUUID() })}
          >
            Got it
          </button>
          <button
            type="button"
            className="secondary-button"
            disabled={saving}
            onClick={() => void submit({ grade: "missed", submission: crypto.randomUUID() })}
          >
            Missed it
          </button>
          {saving && <span role="status">Saving…</span>}
        </div>
      )}
    </section>
  );
}
