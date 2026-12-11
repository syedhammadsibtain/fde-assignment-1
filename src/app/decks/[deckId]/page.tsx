import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { listCards } from "../../../server/cards";
import { getDeck } from "../../../server/decks";
import { CardForm } from "./card-form";

export default async function DeckPage({ params }: { params: Promise<{ deckId: string }> }) {
  await connection();
  const { deckId } = await params;
  const deck = await getDeck(deckId);
  if (!deck) notFound();

  const cards = await listCards(deck.id).catch(() => null);

  return (
    <main className="workspace">
      <Link className="back-link" href="/">All decks</Link>
      <div className="deck-header">
        <h1>{deck.name}</h1>
        {cards && cards.length > 0 && (
          <form action={`/decks/${deck.id}/study`} className="study-entry">
            <button>Study deck</button>
          </form>
        )}
      </div>
      <div className="workspace-grid">
        <CardForm deckId={deck.id} />
        <section className="library" aria-labelledby="cards-title">
          <h2 id="cards-title">Cards</h2>
          {cards === null ? (
            <p role="alert">Couldn’t load cards. Refresh the page to try again.</p>
          ) : cards.length === 0 ? (
            <p>Add your first card to this deck.</p>
          ) : (
            <ul className="cards-list">
              {cards.map((card) => (
                <li key={card.id}>
                  <p className="card-front">{card.front}</p>
                  <p>{card.back}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
