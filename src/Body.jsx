import { useState } from "react";
import Card from "./Card";
import Form from "./Form";
import Search from "./Search";

export default function Body() {
  const defaultCard = {
    id: 0,
    url: "https://facebook.com",
    username: "shahadat@email.com",
    password: 12345678,
    color: "#0000ff",
    category: "social",
  };
  const defaultCard2 = {
    id: 11,
    url: "https://devtomizers.com",
    username: "hossain@email.com",
    password: 12345678,
    color: "#ff0000",
    category: "social",
  };
  const [cards, setCards] = useState([defaultCard, defaultCard2]);
  const [filteredCards, setFilteredCards] = useState([
    defaultCard,
    defaultCard2,
  ]); // UI
  const [nextId, setNextId] = useState(1);

  function handleAddCardClick(card) {
    const newCard = { ...card, id: nextId };
    setCards([...cards, newCard]);
    setFilteredCards([...cards, newCard]);
    setNextId(nextId + 1);
  }

  //Handle Search...
  function handleSearch(e) {
    const value = e.target.value.toLowerCase();
    if (value) {
      const result = cards.filter((card) =>
        card.url.toLowerCase().includes(value),
      );
      setFilteredCards(result);
    } else {
      setFilteredCards(cards);
    }
  }

  //Handle Sort...
  function handleSort(sort) {
    if (sort) {
      const sortedCards = [...filteredCards].sort((a, b) => b.id - a.id);
      setFilteredCards(sortedCards);
    } else {
      const sortedCards2 = [...filteredCards].sort((a, b) => a.id - b.id);
      setFilteredCards(sortedCards2);
    }
  }

  return (
    <main className="p-8">
      <div className="max-w-7xl mx-auto space-y-10 px-4">
        <Form onAddCard={handleAddCardClick} nextId={nextId} />
        <Search onChangeSearch={handleSearch} onSort={handleSort} />
        <Card cards={filteredCards} />
      </div>
    </main>
  );
}
