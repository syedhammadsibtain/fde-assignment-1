"use client";

import { useEffect, useRef, useState } from "react";
import type { StudyCard } from "../../../../server/cards";
import type { Grade } from "../../../../study/leitner";
import { saveStudyGrade } from "./actions";

type Attempt = { grade: Grade; submissionId: string };

export function StudySession({ deckId, initialCards }: { deckId: string; initialCards: StudyCard[] }) {
  const [cards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [retry, setRetry] = useState<Attempt | null>(null);
  const [stale, setStale] = useState(false);
  const [conflictRevision, setConflictRevision] = useState<string>();
  const [expectedRevision, setExpectedRevision] = useState<string>();
  const inFlight = useRef(false);
  const cardHeading = useRef<HTMLHeadingElement>(null);
  const recoveryButton = useRef<HTMLButtonElement>(null);
  const unavailableMessage = useRef<HTMLParagraphElement>(null);
  const card = cards[index];

  useEffect(() => {
    cardHeading.current?.focus();
  }, [index, revealed]);

  useEffect(() => {
    if (saving) return;
    if (stale) unavailableMessage.current?.focus();
    else if (retry || conflictRevision) recoveryButton.current?.focus();
  }, [conflictRevision, retry, saving, stale]);

  async function submit(attempt: Attempt) {
    if (!card || inFlight.current) return;

    inFlight.current = true;
    setSaving(true);
    try {
      const result = await saveStudyGrade({
        ...attempt,
        deckId,
        cardId: card.id,
        expectedRevision: expectedRevision ?? card.grade_revision,
      });

      if (result === "saved") {
        setIndex(index + 1);
        setRevealed(false);
        setRetry(null);
        setExpectedRevision(undefined);
      } else if (result === "stale") {
        setStale(true);
      } else if (typeof result === "object") {
        setRetry(null);
        setConflictRevision(result.currentRevision);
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
      <section className="study-card study-complete">
        <h2 ref={cardHeading} tabIndex={-1}>Session complete</h2>
        <p>{cards.length === 1 ? "You reviewed 1 card." : `You reviewed ${cards.length} cards.`}</p>
      </section>
    );
  }

  return (
    <section className="study-session" aria-label="Study session">
      <div className="study-progress">
        <p>Card {index + 1} of {cards.length}</p>
        <progress aria-hidden="true" value={index} max={cards.length} />
      </div>
      <div className={revealed ? "study-card study-card-revealed" : "study-card"}>
        <h2 ref={cardHeading} tabIndex={-1}>{revealed ? "Answer" : "Question"}</h2>
        <p className="study-text">{revealed ? card.back : card.front}</p>
      </div>
      <div className="study-actions">
        {!revealed ? (
          <button className="study-wide" type="button" onClick={() => setRevealed(true)}>Reveal answer</button>
        ) : stale ? (
          <p className="study-wide" ref={unavailableMessage} tabIndex={-1} role="alert">
            This card is unavailable. Go back to the deck to start again.
          </p>
        ) : conflictRevision ? (
          <>
            <button className="study-wide" ref={recoveryButton} type="button" onClick={() => {
              setExpectedRevision(conflictRevision);
              setConflictRevision(undefined);
              setRevealed(false);
            }}>
              Review this card again
            </button>
            <p className="study-wide" role="alert">
              This card was graded in another session. Review it again before submitting a new grade.
            </p>
          </>
        ) : retry ? (
          <>
            <button
              className="study-wide"
              ref={recoveryButton}
              type="button"
              disabled={saving}
              onClick={() => void submit(retry)}
            >
              {saving ? "Saving…" : "Retry save"}
            </button>
            <p className="study-wide" role="alert">Couldn’t save your grade. Try again.</p>
          </>
        ) : (
          <>
            <button
              type="button"
              disabled={saving}
              onClick={() => void submit({ grade: "correct", submissionId: crypto.randomUUID() })}
            >
              Got it
            </button>
            <button
              type="button"
              className="secondary-button"
              disabled={saving}
              onClick={() => void submit({ grade: "missed", submissionId: crypto.randomUUID() })}
            >
              Missed it
            </button>
          </>
        )}
        <p className="study-wide study-saving" role="status">{saving ? "Saving…" : ""}</p>
      </div>
    </section>
  );
}
