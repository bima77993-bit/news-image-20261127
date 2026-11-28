[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/bima77993-bit/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/bima77993-bit/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# Friday 27 November 2026: 36 stories, 9 regions — Hormuz blockade, EU budget impasse, Riyadh missiles again, Macy's parade off — 13 drawn scenes, map, UTC timeline, date check

A single 1024×1024 front-page image summing up 27 November 2026's world news:
**36 verified stories** — 3 heroes, 12 mid stories, 17 briefs, 4 micros — rendered in
print duotone — black ink with a single brick-red accent on newsprint — set out as a
newspaper front page, not a poster.

## Structure

- **Masthead** — "Friday 27 Nov 2026" with a date check: every story was first
  reported 26–27 Nov 2026. A descriptive deck under it lists the day's strongest
  items and the features (13 drawn scenes, world map, UTC timeline, date check).
- **Hero 1 (lead, Middle East / energy)** — US jet disables the blockade-runner
  Pacific Archer in the Gulf of Oman; Iran keeps Hormuz shut; 17 tankers struck this
  month; Brent $94.61, +3.5%. Iran adviser rules out reopening Hormuz; Tehran's claim
  its commandos retook two tankers is labelled unconfirmed.
- **Hero 2 (Europe / summit)** — EU budget talks collapse after 12+ hours; no deal
  on the 2028–34 budget until December; 24 states back a €45bn Ukraine loan;
  Hernández de Cos named next ECB president.
- **Hero 3 (Middle East / Saudi Arabia)** — Riyadh hit again: 2 ballistic missiles
  intercepted, 3rd night in a row; Jazan refinery hit, 1 Nepali worker killed;
  Aramco building burns in Dhahran; airport and Dammam hit too.
- **Mid grid (12, each with its own drawn scene)** — US storm (~980,000 without
  power, Macy's parade postponed — a first), Russia's 155 drones on Ukraine,
  Zelensky–Trump–Putin, US trade deficit $149.5bn, Ukraine's laser drone kill,
  Mecca defence pact, Black Sea ceasefire offer, Mexico's DEA protest, Taiwan
  elections, New Zealand's hung parliament, SAP incident, chess Game 3 drawn.
- **In Brief (17)** — birthright-citizenship block, Lukoil deal, India–US trade,
  Venezuela, 9 Ukrainian children home, Iraq oil crackdown, Nvidia in Shanghai,
  Germany's €555.94bn budget, Canada Bill 21, Brazil finance chief, Myanmar ICJ,
  Kenya cult conviction, China defence education, Norse Atlantic, US hypersonic
  battery, North Korea halting troops to Russia, Russia refining at a 20-year low.
- **Micro (4)** — Belgium satellite factory, Latvia drone incursion, Maryland Bay
  Bridge hotline mix-up, FAO–WFP hunger hotspots.
- **World map** — simplified continents marking where each story happened, plus a UTC
  timeline of the day, and a CLAIMED vs CONFIRMED box separating claims from facts.

## How it is built

`main.ts` (Node 22, standard library only) checks the bundled `entry.png`
before anything is written: PNG signature, a CRC-32 walk over every chunk,
IHDR 1024×1024 8-bit RGB with compression 0, filter 0 and interlace 0 or 1,
exactly one IHDR, at least one IDAT chunk, an IEND with no trailing bytes,
and a file size of at most 1 MiB. It then writes the PNG's exact bytes to
`$MAKEFUN_OUTPUT_DIR/entry.png`, deterministically.

## Verification (local)

- `entry.png` 1024×1024 RGB, 324,616 bytes (< 1 MiB),
  sha256 `01a446999d99dd8326d37fce575da4727bab010f82b57ea15df4b550efe86bc5`
- Rendered twice via headless Chrome/CDP: byte-identical, "no truncations";
  checked visually at full size and at 300 px.
- `main.ts` (rewritten from scratch for this entry, then revised in a second pass)
  runs twice with identical output bytes.
- Facts checked against the 27 Nov research (Brent $94.61 +3.5%, 17 tankers
  struck, 2 Riyadh missiles intercepted, Jazan 1 killed, ~980,000 without
  power, trade deficit $149.5bn, Game 3 drawn 60 moves 1.5–1.5, Germany
  budget 316–260, Bill 21 upheld). The "$106 oil" claim and the conflicting
  Bogor mine figures were deliberately NOT used.

## Links

- Competition: https://make.fun/bounty/news-image-20261127
- Leaderboard: https://make.fun/bounty/news-image-20261127/leaderboard
