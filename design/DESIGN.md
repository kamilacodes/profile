# Design system

**Idea:** the cutoff. A credit-risk analyst decides where a line goes, so the page opens on one you can
drag. Below it, the same made-up applicants act out what each of her analyses did. The direction is Kamila's own ("The cutoff", from her set of portfolio directions).

The reader is a hiring manager or recruiter in Sweden: the headline, role, city and email are on the first
screen. The layout is a normal, compact website; motion lives inside pictures that explain something.

## Colour

OKLCH tokens in the `@theme` block at the top of `src/index.css`. Two colours carry meaning.

| Colour | Tokens | Job |
|--------|--------|-----|
| Cobalt | `cobalt`, `cobalt-deep`, `sky` | Approved, on target, current; also the main button and the closing ground |
| Coral | `coral`, `coral-pale`, `coral-ink` | Default, or a flagged reading. `coral-ink` is the text version |
| Ink on cool white | `ink`, `soft`, `ground`, `rule`, `declined` | Everything else |

The thesis reverses to white on ink. Text contrast is 4.5:1 or better.

## Type

One family: Schibsted Grotesk (variable, self-hosted with Fontsource), at 400, 500 and 600.
Sizes: display, heading, title, lede, body, small. Labels are sentence case and never tracked.

## Pieces

| Piece | Where | What it is |
|-------|-------|------------|
| Cutoff chart | Hero | Two made-up score curves. A native range input covers the plot, so it works by mouse, touch and keyboard, and the sentence below reads out the result |
| Bar | Top | Sticky. A marker slides to the current section; Email me and pause are always within reach |
| Crowd | Work | 150 dots rearrange themselves into a small diagram of each analysis. The open item moves on after nine seconds. On phones the picture stays under the bar while the list scrolls. The diagrams show the method, not results |
| Role line | Experience | A line that fills as the reader moves down the roles |
| Rolling forecast | Thesis | A made-up series against its 90% band, with misses in coral |
| Coverage chart | Thesis | Three published readings against the 90% target; they slide to their places once |
| Waves | Contact | Two slow waves over the closing ground |

Every picture with made-up data says so beside it.

## Motion

One picture runs at a time per screen, and each explains the text next to it. Pictures stop when they
leave the screen. Pointing at the Work list, or focusing it, holds the open item. Scrolling is the
browser's own, and nothing follows the pointer. The pause button in the bar stops everything and the
choice is remembered; `prefers-reduced-motion` starts the page paused on still frames. Without JavaScript
the pictures that need it are left out and all the text reads.

An earlier version ran one river down the whole page. It was dropped because it decided the layout
and carried little information.

## Rules the tests hold

- The Uzum analyses are told without figures. The hero's percentages come from the made-up curves, and the page says so.
- The page names no co-author.
- The thesis figures stay as published.
- Roles run newest first.
