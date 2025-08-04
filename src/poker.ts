import { Card, CardValue } from './util/types';

export function isPair(hand: Card[]): boolean {
  const valueCount: Record<string, number> = {};

  for (const card of hand) {
    valueCount[card.value] = (valueCount[card.value] || 0) + 1;
  }

  return Object.values(valueCount).some((count) => count === 2);
}

export function isTwoPair(hand: Card[]): boolean {
  const valueCount: Record<string, number> = {};

  for (const card of hand) {
    valueCount[card.value] = (valueCount[card.value] || 0) + 1;
  }

  return Object.values(valueCount).filter((count) => count === 2).length === 2;
}

export function isThreeOfAKind(hand: Card[]): boolean {
  const valueCount: Record<string, number> = {};

  for (const card of hand) {
    valueCount[card.value] = (valueCount[card.value] || 0) + 1;
  }

  return Object.values(valueCount).some((count) => count === 3);
}

export function isFourOfAKind(hand: Card[]): boolean {
  const valueCount: Record<string, number> = {};

  for (const card of hand) {
    valueCount[card.value] = (valueCount[card.value] || 0) + 1;
  }

  return Object.values(valueCount).some((count) => count === 4);
}

function valueToNumber(value: CardValue): number {
  switch (value) {
    case CardValue.Two:
      return 2;
    case CardValue.Three:
      return 3;
    case CardValue.Four:
      return 4;
    case CardValue.Five:
      return 5;
    case CardValue.Six:
      return 6;
    case CardValue.Seven:
      return 7;
    case CardValue.Eight:
      return 8;
    case CardValue.Nine:
      return 9;
    case CardValue.Ten:
      return 10;
    case CardValue.Jack:
      return 11;
    case CardValue.Queen:
      return 12;
    case CardValue.King:
      return 13;
    case CardValue.Ace:
      return 14;
  }
}

export function isStraight(hand: Card[]): boolean {
  const cardValues = hand
    .map(({ value }) => valueToNumber(value))
    .sort((a, b) => a - b);

  let isSequential = true;
  for (let i = 1; i < cardValues.length; i++) {
    if (cardValues[i] !== cardValues[i - 1]! + 1) {
      isSequential = false;
      break;
    }
  }
  return isSequential;
}

export function isFlush(hand: Card[]): boolean {
  const cardSuits = new Set(hand.map(({ suit }) => suit));
  return cardSuits.size === 1;
}

export function isFullHouse(hand: Card[]): boolean {
  const valueCount: Record<string, number> = {};

  for (const card of hand) {
    valueCount[card.value] = (valueCount[card.value] || 0) + 1;
  }

  const counts = Object.values(valueCount);
  return counts.includes(3) && counts.includes(2);
}

export function isStraightFlush(hand: Card[]): boolean {
  return isStraight(hand) && isFlush(hand);
}

export function isRoyalFlush(hand: Card[]): boolean {
  const royalFlushValues = new Set([
    CardValue.Ten,
    CardValue.Jack,
    CardValue.Queen,
    CardValue.King,
    CardValue.Ace,
  ]);

  const handValues = new Set(hand.map(({ value }) => value));

  return (
    isFlush(hand) &&
    [...royalFlushValues].every((value) => handValues.has(value))
  );
}

export function isFaceCard(card: Card): boolean {
  return (
    card.value === CardValue.Jack ||
    card.value === CardValue.Queen ||
    card.value === CardValue.King
  );
}

export function isJackOrBetter(card: Card): boolean {
  if (card.value === CardValue.Ace) {
    return true;
  }
  return isFaceCard(card);
}
