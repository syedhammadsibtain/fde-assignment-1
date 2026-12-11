"use client";

import { useActionState, useState } from "react";
import { saveCard } from "./actions";

const initialState = { error: "" };

export function CardForm({ deckId }: { deckId: string }) {
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [state, submit, pending] = useActionState(async (_previous: typeof initialState, data: FormData) => {
    const result = await saveCard(deckId, data);
    if (!result.error) {
      setFront("");
      setBack("");
    }
    return result;
  }, initialState);

  return (
    <form action={submit} className="deck-form card-form" aria-labelledby="add-card-title">
      <h2 id="add-card-title">Add a card</h2>
      <label htmlFor="card-front">Front</label>
      <textarea
        id="card-front"
        name="front"
        value={front}
        onChange={(event) => setFront(event.target.value)}
        placeholder="Write a question"
        readOnly={pending}
        aria-describedby="card-limit"
      />
      <label htmlFor="card-back">Back</label>
      <textarea
        id="card-back"
        name="back"
        value={back}
        onChange={(event) => setBack(event.target.value)}
        placeholder="Write the answer"
        readOnly={pending}
        aria-describedby="card-limit"
      />
      <p id="card-limit">Up to 200 characters per side.</p>
      {state.error && <p className="message" role="alert">{state.error}</p>}
      <button disabled={pending}>{pending ? "Saving…" : "Save card"}</button>
    </form>
  );
}
