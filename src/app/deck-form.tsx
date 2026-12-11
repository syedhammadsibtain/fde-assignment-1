"use client";

import { useActionState, useState } from "react";
import { saveDeck, type DeckFormState } from "./actions";

const initialState: DeckFormState = { error: "" };

export function DeckForm() {
  const [name, setName] = useState("");
  const [state, submit, pending] = useActionState(async (_previous: DeckFormState, data: FormData) => {
    const result = await saveDeck(data);
    if (!result.error) setName("");
    return result;
  }, initialState);

  return (
    <form action={submit} className="deck-form">
      <label htmlFor="deck-name">Deck name</label>
      <div className="form-fields">
        <input
          id="deck-name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Biology"
          required
          readOnly={pending}
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "deck-error" : undefined}
        />
        <button disabled={pending}>{pending ? "Creating…" : "Create deck"}</button>
      </div>
      {state.error && <p id="deck-error" className="message" role="alert">{state.error}</p>}
    </form>
  );
}
