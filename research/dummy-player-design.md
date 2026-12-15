# Standard Dummy Player — Data Model and Turn Flow

**Status:** Design proposal approved for implementation planning; no feature code changed in this design step.
**Scope:** Standard Dummy Player only. Volkare and Proxy remain separate engines.
**Reference implementation:** [Kyle Reed's Mage Knight Dummy Player](https://github.com/kallanreed/kallanreed.github.io/tree/master/mk-dummy). Used as a behavioural and data reference, not as rules authority.

## Product intent

The app simulates the Standard Dummy's coloured Deed deck and turn procedure. The player selects an unused Hero to act as the Dummy. The app tracks the Dummy's crystals, card colours, draws, discard pool, remaining cards and end-of-round announcement. The physical cards and crystals remain on the table and are mirrored by the app; the app is the procedural tracker.

The app does not simulate individual Advanced Action card identities/effects, the Spell deck, mana dice, map movement, combat or player actions.

## Reference data found in the original implementation

The original JavaScript defines a 16-card starting deck with four cards of each colour: red, green, blue and white. It also defines these starting crystal counts:

| Hero | Red | Green | Blue | White |
|---|---:|---:|---:|---:|
| Norowas | 0 | 1 | 0 | 2 |
| Tovak | 1 | 0 | 2 | 0 |
| Goldyx | 0 | 2 | 1 | 0 |
| Arythea | 2 | 0 | 0 | 1 |
| Wolfhawk | 0 | 0 | 1 | 2 |
| Braevalar | 0 | 1 | 2 | 0 |
| Krang | 2 | 1 | 0 | 0 |

These values are transcribed from the fan implementation's mk-dummy/code/mk-dummy.js. They are provisional reference data until checked against the official Hero cards and rulebook. The source lists seven Heroes; the companion's Hero catalogue also contains Coral, so Coral must not be assigned invented Dummy starting values. Coral remains unavailable as a Dummy choice until an authoritative starting inventory is established.

## Proposed persistent state

    {
      schemaVersion: 1,
      heroId: 'norowas',
      round: 1,
      drawPile: ['red', 'green', 'blue'],
      discardPile: ['white'],
      crystals: { red: 0, green: 1, blue: 0, white: 2 },
      turnHistory: [{
        turn: 1,
        initialDraw: ['green', 'red', 'blue'],
        triggerColour: 'blue',
        bonusDraw: ['white', 'green'],
        totalDrawn: 5
      }],
      endOfRoundAnnounced: false
    }

The arrays above are illustrative, not a prescribed shuffle order. The actual initial deck contains 16 colour entries. The draw pile and discard pile together contain every card currently owned by the Dummy. Turn history is retained for the current session so the player can see the colour sequence. Presentation-only state is not persisted in the domain object.

## Turn flow

1. **Start turn:** If the draw pile is empty at the beginning of the Dummy's turn, announce End of Round. All non-Dummy players receive one more turn.
2. **Initial draw:** Otherwise draw up to three cards and move them to the discard pile.
3. **Check trigger:** Only if three cards were drawn, inspect the third card's colour.
4. **Bonus draw:** Draw up to the number of crystals of that colour. Bonus cards do not trigger further draws.
5. **Complete:** Show initial and bonus draws separately, update the remaining count, and allow the session to continue.
6. **Deck exhaustion mid-turn:** If the draw pile becomes empty while drawing, do not announce End of Round until the Dummy's next scheduled turn begins.

The “only if three cards were drawn” condition is important. The original fan implementation checks the last card even if fewer than three cards were available; the companion will follow the official end-of-round timing rather than copy that edge-case behaviour.

## Round preparation

At the end of the round, the app asks for two facts from the physical offer:

- **New Advanced Action colour:** add one card of that colour to the Dummy's deck.
- **New Spell colour:** add one crystal of that colour to the Dummy's inventory.

Then combine the remaining draw pile and discard pile with the new card, shuffle the complete deck, increment the round, clear the previous round's turn history, and reset the end-of-round flag. Crystal inventory carries forward and has no three-crystal cap.

The app records only the colours, not the actual Advanced Action or Spell identities. The player still resolves the physical offer and puts the physical Spell on the bottom of the Spell deck as normal.

## UX flow

- **Session setup:** choose an unused Dummy Hero; initialize the verified Hero crystal inventory and 16-card deck; show the selected Hero portrait/name if licensed project assets are available.
- **Dummy dashboard:** crystal inventory (four colours), cards remaining, round number, and a prominent Play Turn action.
- **Turn result:** show the three initial cards in order; visually mark the third as the trigger; show any bonus cards in a separate group; state how many cards remain.
- **End of Round:** announce clearly only when the deck is empty at the start of a Dummy turn; show that each non-Dummy player gets one final turn.
- **Round preparation:** select new crystal colour and new card colour; confirm both; shuffle and start the next round.
- **Recovery:** allow correction of crystal counts and card composition through an explicit adjustment action, with confirmation and an event record. Do not silently mutate the simulated deck.

## Domain boundaries and test cases

Pure domain operations should cover: create state, shuffle, begin turn, draw initial cards, resolve bonus draws, finish turn, announce end of round, add round card/crystal, shuffle for next round, and validate deck conservation. The UI invokes these operations; it does not implement the rules itself.

Acceptance tests:
- Starting deck has exactly 16 cards: four of each colour.
- Every original reference Hero has the recorded initial crystal inventory; unsupported Heroes are not silently assigned one.
- Empty deck at turn start announces End of Round and draws nothing.
- Two cards remaining at turn start are drawn without a colour check; End of Round is announced on the next Dummy turn.
- Three cards drawn: only the third card's colour determines bonus draws.
- Zero matching crystals means no bonus draw.
- Two matching crystals draw up to two cards; bonus cards do not chain.
- If fewer bonus cards remain than crystals, draw only those available; announce End of Round on the next Dummy turn.
- New round adds exactly one selected-colour card and one selected-colour crystal, preserves all existing crystals, shuffles all cards together and clears round history.
- Draw pile plus discard pile equals the total card count at all times.
- State survives reload and restores the same deck order and turn history.

## Source and authority notes

- The official Ultimate Edition rulebook remains the authority for the Dummy procedure (printed pp. 14–15, as indexed in the repository's opponent specification).
- The supplied *Compendium of Q&A*, section “Dummy Player, Turn Start” (S1–S3), confirms that the Dummy's starting mana tokens match the coloured dots on its Hero card; an additional token is added at the end of every Round; these tokens are markers for additional Deed-card flips; and End of Round is announced only if the deck is empty at the beginning of the Dummy's turn. If the deck empties during flips, announcement waits until the next Dummy turn. The other players then receive one more turn.
- The 16-card colour distribution and the seven Hero inventories above are taken from the fan implementation, not from the Q&A excerpt. Verify these against official components before marking them official.
- The original fan implementation's draw algorithm uses the third/last card's colour and does not chain bonus draws. Its fewer-than-three-cards edge case is intentionally not copied.