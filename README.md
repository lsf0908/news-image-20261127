# The World in One Day — 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/lsf0908/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/lsf0908/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

An entry for the [make.fun](https://make.fun/bounty/news-image-20261127) news-image bounty
`news-image-20261127`: one image summing up the world's news of Friday,
27 November 2026.

The image is a single-sheet world newspaper for the day — **34 stories,
9 regions, 18 fields, all dated 27 November 2026**. The date is the
largest element on the page. Under it: a UTC timeline of the day, a
"day in numbers" band (20% top tariff rate proposed · STAR 50 +15% ·
650,000+ US customers without power · Brent near $97 · 16 UN hunger
hotspots · $12.9bn forecast Black Friday online sales), then 13
illustrated panels, a dot-matrix world map with numbered pins matching
the panels and a region tally, 21 more one-line dispatches, and a
DATE CHECK box listing the near-miss stories deliberately left out as
24–26 November news (the tariff proposal itself was 25 November — the
lead panel is the 27 November backlash to it).

The 13 panels:

1. **Washington · Trade** — the world hits back at the US tariff plan;
   China, the EU and Japan reject proposed duties of up to 20% on 14
   partners, Beijing warns of "necessary measures" (Dawn/AFP, Times).
2. **Shanghai · Markets** — China stocks leap most in two years;
   Shanghai +3.7%, STAR 50 +15%, chip stocks +19% as Beijing orders
   state investors to steady the market (Xinhua, Reuters, CNA).
3. **Jazan · Energy** — a projectile strike halts part of Aramco's
   Jazan refinery and kills a Nepalese worker; Brent crude nears $97
   (Reuters, WSJ, CNN).
4. **Brussels · Politics** — the EU summit ends with no loan deal: 24
   of 27 back a €45bn Ukraine loan, but its financing and the 2028–34
   budget stay open until 17–18 December (AP, Kyiv Post, ANI).
5. **Wellington · Election** — New Zealand's final count leaves Luxon's
   coalition on 65 of 130 seats, one short; the Opportunity Party holds
   the balance (Reuters).
6. **Fujian · Military** — satellite images show China testing an
   800 m floating bridge of civilian ships in Taiwan-landing drills
   (Reuters).
7. **Baghdad · Politics** — Trump backs Iraq's PM al-Zaidi as Baghdad
   moves to halt oil smuggling and put all weapons under state control
   (Reuters).
8. **Gaza City · War** — seven strikes flatten five apartment blocks,
   displacing dozens of families (Anadolu).
9. **Brasilia · Economy** — Lula names Bradesco chairman Trabuco
   finance minister; São Paulo stocks rose 6% on the pick (Reuters,
   AFP).
10. **Niger · Conflict** — militants storm a National Guard post in the
    south-west, killing 13 soldiers and wounding 20 (Reuters, defence
    ministry).
11. **Rome · Food** — FAO and WFP say hunger hotspots grow from 13 to
    16, with famine risk in parts of Sudan and South Sudan as El Niño
    bites (Reuters, UN agencies).
12. **US East Coast · Weather** — a Thanksgiving nor'easter leaves
    650,000+ customers without power, gusts to 82 mph, 2,000+ flights
    delayed (weather.com, storm reports).
13. **Valencia · Sport** — Marc Márquez, 33, announces his retirement
    after the Valencia finale; the eight-time champion bows out on top
    despite a Ducati contract to 2028 (Reuters, motogp.com, Ducati).

The 21 briefs (14–34) cover the CPTPP's entry talks, Black Friday's
$12.9bn forecast, 17 villagers killed in Nigeria's Plateau state,
Turkey's ratified Mecca defence pact, condemned Marseille fan violence,
$254m of garment orders shifting from Bangladesh to India, China's
industrial profits up 20.1% in October, the Sensex down 989 points,
Spain's campaign close before Sunday's snap election, the level chess
title match, New Zealand 246 for 5 against India, North Melbourne's
third straight AFLW title, Istanbul's crime-film festival, US chip
curbs on China's AI labs, Thursday's Europa League results, S&P putting
Nvidia on downgrade watch, SAP's 10,000+ planned job cuts, Tokyo's
fastest core inflation this year, Japan Tobacco eyeing Imperial Brands,
gold near $3,570, and French inflation easing to 3.2%.

Every panel carries a sourcing tag — OFFICIAL, REPORTED or CONFIRMED —
and the footer credits the wires and outlets behind the page: Reuters,
AP, AFP, Anadolu, Xinhua, Bloomberg, Dawn, CNA, weather.com, All India
Radio and motogp.com.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The run is deterministic: the same bytes are written on every run.
