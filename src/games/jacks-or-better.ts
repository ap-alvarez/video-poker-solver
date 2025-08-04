import {
  isFlush,
  isFourOfAKind,
  isFullHouse,
  isJackOrBetter,
  isRoyalFlush,
  isStraight,
  isStraightFlush,
  isThreeOfAKind,
  isTwoPair,
} from '../poker';
import { Card } from '../util/types';

const HandValue = {
  RoyalFlush: 800,
  StraightFlush: 50,
  FourOfAKind: 25,
  FullHouse: 9,
  Flush: 6,
  Straight: 4,
  ThreeOfAKind: 3,
  TwoPair: 2,
  JacksOrBetter: 1,
};

type HandType = keyof typeof HandValue;

function isJacksOrBetter(hand: Card[]): boolean {
  const valueCount: Record<string, number> = {};
  for (const card of hand) {
    if (isJackOrBetter(card)) {
      valueCount[card.value] = (valueCount[card.value] || 0) + 1;
    }
  }
  return Object.values(valueCount).some((count) => count >= 2);
}

export function getHandValue(hand: Card[]): number {
  switch (true) {
    case isRoyalFlush(hand):
      return HandValue.RoyalFlush;
    case isStraightFlush(hand):
      return HandValue.StraightFlush;
    case isFourOfAKind(hand):
      return HandValue.FourOfAKind;
    case isFullHouse(hand):
      return HandValue.FullHouse;
    case isFlush(hand):
      return HandValue.Flush;
    case isStraight(hand):
      return HandValue.Straight;
    case isThreeOfAKind(hand):
      return HandValue.ThreeOfAKind;
    case isTwoPair(hand):
      return HandValue.TwoPair;
    case isJacksOrBetter(hand):
      return HandValue.JacksOrBetter;
    default:
      return 0; // High card or no valid hand
  }
}
