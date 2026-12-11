import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { listStudyCards } from "../../../../server/cards";
import { getDeck } from "../../../../server/decks";
import { studyOrder } from "../../../../study/leitner";
import { StudySession } from "./study-session";

export default async function StudyPage({ params }: { params: Promise<{ deckId: string }> }) {
  await connection();
  const { deckId } = await params;
  const deck = await getDeck(deckId);
  if (!deck) notFound();

  const cards = await listStudyCards(deck.id).catch(() => null);
  const deckPath = `/decks/${deck.id}`;

  return (
    <>
      <header className="masthead"><Link href="/">StudySprint</Link></header>
      <main>
        <Link className="back-link" href={deckPath}>Back to deck</Link>
        <h1 className="deck-title">{deck.name}</h1>
        {cards === null ? (
          <p role="alert">Couldn’t load cards. Refresh the page to try again.</p>
        ) : cards.length === 0 ? (
          <p>Add your first card to this deck before studying.</p>
        ) : (
          <StudySession deckId={deck.id} initialCards={studyOrder(cards)} />
        )}
      </main>
    </>
  );
}
