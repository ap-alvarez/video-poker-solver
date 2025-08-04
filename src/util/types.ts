import { Style } from 'node:util';

export enum CardValue {
  Two = '2',
  Three = '3',
  Four = '4',
  Five = '5',
  Six = '6',
  Seven = '7',
  Eight = '8',
  Nine = '9',
  Ten = 't',
  Jack = 'j',
  Queen = 'q',
  King = 'k',
  Ace = 'a',
}

export enum CardSuit {
  Spades = 's',
  Hearts = 'h',
  Diamonds = 'd',
  Clubs = 'c',
}

export interface Card {
  value: CardValue;
  suit: CardSuit;
}

// Manual definition of ForegroundColors
// https://nodejs.org/docs/latest/api/util.html#foreground-colors
export type ForegroundColors =
  | 'black'
  | 'blackBright'
  | 'blue'
  | 'blueBright'
  | 'cyan'
  | 'cyanBright'
  | 'gray'
  | 'green'
  | 'greenBright'
  | 'grey'
  | 'magenta'
  | 'magentaBright'
  | 'red'
  | 'redBright'
  | 'white'
  | 'whiteBright'
  | 'yellow'
  | 'yellowBright';
