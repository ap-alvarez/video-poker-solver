import * as readline from 'node:readline';
import { Card, CardSuit, CardValue, ForegroundColors } from './types';
import { styleText } from 'node:util';

export function askQuestion(query: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) =>
    rl.question(query, (ans) => {
      rl.close();
      resolve(ans);
    })
  );
}

export function interpretHandFromInput(input: string): Card[] {
  const cards: Card[] = [];
  const cardStrings = input.toLowerCase().split(' ');

  for (const cardString of cardStrings) {
    const value = cardString[0] as CardValue;
    const suit = cardString[1] as CardSuit;

    if (value && suit) {
      cards.push({ value, suit });
    }
  }

  if (cards.length !== 5) {
    throw new Error('You must enter exactly 5 cards.');
  }

  return cards;
}

const CardSuitIcon: Record<CardSuit, string> = {
  [CardSuit.Spades]: '♠',
  [CardSuit.Hearts]: '♥',
  [CardSuit.Diamonds]: '♦',
  [CardSuit.Clubs]: '♣',
};

const CardSuitColor: Record<CardSuit, ForegroundColors> = {
  [CardSuit.Spades]: 'gray',
  [CardSuit.Hearts]: 'red',
  [CardSuit.Diamonds]: 'cyan',
  [CardSuit.Clubs]: 'green',
};

function formatCard(card: Card): string {
  return styleText(
    CardSuitColor[card.suit],
    `${card.value.toUpperCase()}${CardSuitIcon[card.suit]}`
  );
}

export function formatHand(cards: Card[]): string {
  if (cards.length === 0) {
    return 'No cards';
  }
  return cards.map(formatCard).join('  ');
}

export function printHand(cards: Card[], label?: string): void {
  let output = label ? `${label}: ` : '';
  output += formatHand(cards);
  console.log(output);
}
