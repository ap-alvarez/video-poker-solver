import { formatHand, printHand } from './util/io';
import { getHandValue } from './games/jacks-or-better';
import { Card, CardSuit, CardValue } from './util/types';

export function solveHand(dealtHand: Card[]) {
  const allPossibleHeldHands = createAllPossibleHeldHands(dealtHand);
  const evaluatedHands = allPossibleHeldHands.reduce(
    (acc: Record<string, number>, heldHand) => {
      const value = findExpectedValue(dealtHand, heldHand);
      acc[formatHand(heldHand)] = value;
      return acc;
    },
    {}
  );
  const rankedHands = Object.entries(evaluatedHands).sort(
    ([_hand1, value1], [_hand2, value2]) => {
      return value2 - value1; // Sort by hand value (descending)
    }
  );
  console.log('------- Best Hands -------');
  rankedHands.slice(0, 5).forEach(([hand, value]) => {
    console.log(`${value.toPrecision(5)}: ${hand}`);
  });
  console.log('--------------------------');
}

export function createAllPossibleHeldHands(dealtHand: Card[]): Card[][] {
  const heldHands: Card[][] = [[]];
  const totalCards = dealtHand.length;

  // Generate all combinations of held cards
  for (let i = 0; i < 1 << totalCards; i++) {
    const heldHand: Card[] = [];
    for (let j = 0; j < totalCards; j++) {
      if (i & (1 << j)) {
        // @ts-ignore
        heldHand.push(dealtHand[j]);
      }
    }
    if (heldHand.length > 0 && heldHand.length <= totalCards) {
      heldHands.push(heldHand);
    }
  }

  return heldHands;
}

export function createFullDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of Object.values(CardSuit)) {
    for (const value of Object.values(CardValue)) {
      deck.push({ suit, value });
    }
  }
  return deck;
}

export function createAllPossibleDraws(
  dealtHand: Card[],
  heldCards: Card[]
): Card[][] {
  const allPossibleDraws: Card[][] = [];

  // Create a helper function to check if two cards are equal
  const areCardsEqual = (card1: Card, card2: Card): boolean => {
    const equalSuit = card1.suit === card2.suit;
    const equalValue = card1.value == card2.value;

    return equalSuit && equalValue;
  };

  // Create a full deck
  const fullDeck = createFullDeck();

  // Filter out cards that are already in the dealt hand
  const availableCards = fullDeck.filter((card) => {
    // Check if this card is in the dealt hand
    return !dealtHand.some((dealtCard) => areCardsEqual(card, dealtCard));
  });

  const drawnCards = 5 - heldCards.length;

  // Helper function to generate combinations recursively
  function generateCombinations(
    startIndex: number,
    currentCombination: Card[],
    remainingCards: number
  ): void {
    // Base case: if we have selected the required number of cards
    if (remainingCards === 0) {
      allPossibleDraws.push([...currentCombination]);
      return;
    }

    // If there aren't enough remaining cards to choose from
    if (startIndex + remainingCards > availableCards.length) {
      return;
    }

    // For each available card starting from startIndex
    for (let i = startIndex; i < availableCards.length; i++) {
      // Include the current card
      currentCombination.push(availableCards[i]!);

      // Recursively generate combinations with the next card
      generateCombinations(i + 1, currentCombination, remainingCards - 1);

      // Backtrack: remove the current card to try the next one
      currentCombination.pop();
    }
  }

  // Start generating combinations
  generateCombinations(0, [], drawnCards);

  return allPossibleDraws;
}

export function evaluateHand(hand: Card[]): number {
  return getHandValue(hand);
}

export function findExpectedValue(dealtHand: Card[], heldCards: Card[]) {
  const possibleDraws = createAllPossibleDraws(dealtHand, heldCards);

  let expectedValue = 0;
  for (const draw of possibleDraws) {
    expectedValue += evaluateHand([...heldCards, ...draw]);
  }

  return expectedValue / possibleDraws.length;
}
