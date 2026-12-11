import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "../server/decks";
import { DeckForm } from "./deck-form";

export default async function DecksPage() {
  await connection();
  const decks = await listDecks().catch(() => null);

  return (
    <>
      <header className="masthead">StudySprint</header>
      <main>
        <h1>Study decks</h1>
        <DeckForm />
        <section className="library" aria-labelledby="library-title">
          <h2 id="library-title">Shared decks</h2>
          {decks === null ? (
            <p role="alert">Couldn’t load decks. Refresh the page to try again.</p>
          ) : decks.length === 0 ? (
            <p>No decks yet. Create one to get started.</p>
          ) : (
            <ul>{decks.map((deck) => <li key={deck.id}><Link href={`/decks/${deck.id}`}>{deck.name}</Link></li>)}</ul>
          )}
        </section>
      </main>
    </>
  );
}
