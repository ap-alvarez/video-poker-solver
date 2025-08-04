# Video Poker Solver

## Installation

1. Check out the project from GitHub.
2. Ensure you have Node v24 installed
3. Run `npm i` to install the node dependencies
4. Run `npm start` to build and run the application

## Usage

Run `npm start` to build and run the program.

It will continually prompt you for the hand you have been dealt.

Input each card using a single character for the number, followed by a single character for the suit, referencing the charts below. Each different card should be separated by a space.

### Card Values

| Name  | Value |
| ----- | ----- |
| 2     | 2     |
| 3     | 3     |
| 4     | 4     |
| 5     | 5     |
| 6     | 6     |
| 7     | 7     |
| 8     | 8     |
| 9     | 9     |
| 10    | t     |
| Jack  | j     |
| Queen | q     |
| King  | k     |
| Ace   | a     |

### Suits

| Suit    | Value |
| ------- | ----- |
| Heart   | h     |
| Diamond | d     |
| Club    | c     |
| Spade   | s     |

### Example

`4h 9c th jd as`

**4h** = 4 of Hearts  
**9c** = 9 of Clubs  
**th** = 10 of Hearts  
**jd** = Jack of Diamonds  
**as** = Ace of Spades

## Methodology

#### The solver operates by finding the selection of cards with the highest **expected value (EV)**:

##### Step 1

Calculate all possible combinations of hands that could be held from the hand you were dealt.

##### Step 2

For each possible held hand, generate all possible combinations of cards that might be dealt to replace the other cards in the hand.

##### Step 3

Evaluate the value of each possible set of replacements by calculating the value of the hand they complete

##### Step 4

Average out the values of all sets of replacements for a held hand to find its expected value (EV)

##### Step 5

Sort all combinations of held hands by their EV, and return the top 5 to the user
