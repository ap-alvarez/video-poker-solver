import { styleText } from 'node:util';
import { Card, CardSuit, CardValue, ForegroundColors } from './util/types';
import { solveHand } from './solver';
import { askQuestion, interpretHandFromInput, printHand } from './util/io';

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

function displaySolution(dealtHand: Card[], heldCards: Card[]) {
  printHand(heldCards, 'Held Cards');
}

async function run() {
  while (true) {
    const dealtHandInput = await askQuestion('Hand: ');
    let dealtHand: Card[];
    try {
      dealtHand = interpretHandFromInput(dealtHandInput);
    } catch (error) {
      console.error((error as Error).message);
      continue;
    }
    printHand(dealtHand, 'Dealt Hand');
    solveHand(dealtHand);
  }
}

run();
