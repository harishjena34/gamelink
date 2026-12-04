# GameLink design system: neon

Direction: dark neon gaming marketplace. Not based on real-site examples (UXKIN not connected); chosen from the owner's brief ("neon style") and the rules in the web-design-system skill.

## Color (dark only)
| Token | Value | Role |
|---|---|---|
| --bg | #070912 | page background |
| --panel | #0e1120 | cards, boxes, filter panel |
| --panel2 | #151a30 | inputs, chips, inner blocks |
| --line | #232a4a | borders and dividers |
| --text | #eef1ff | body text (contrast > 15:1 on --bg) |
| --muted | #9aa3c7 | secondary text (> 6:1 on --panel) |
| --primary | #19e3ff | buttons, links, active states, focus ring |
| --accent | #ff4fd8 | Casual Girl Gamer section, "Pro" tier, highlights (one accent only) |
| --green | #22c55e | Online, success, WhatsApp buttons |
| --amber | #f59e0b | Busy |

Primary buttons use dark text (#04121a) on --primary. Glow is used only on primary buttons, active chips, card hover and the hero art.

## Typography
- Headings: Chakra Petch 600/700 (sporty, readable), italic for page titles.
- Body: Inter 400/500/600/700, 16px minimum on mobile inputs.
- Scale: 12, 14, 16, 18, 24, 34, 58 px.

## Spacing and shape
- 4/8 based spacing; sections 64px (40px on mobile); content width 1180px.
- Radius: 8 (tags), 12 (inputs), 16 (cards), 999 (buttons, chips).
- Depth: 1px borders; one soft glow shadow for primary elements.

## Components
Buttons: primary (cyan), secondary (outline), WhatsApp (green). All 44px+ on mobile, visible focus ring (2px --primary).
Cards: player cards get a tier color border; hover lifts 3px and glows.
Icons: inline monoline SVG, 1.8px stroke, --primary. No emoji as icons.

## Imagery
- Original neon artwork only (crosshair/frames). No Garena or Free Fire artwork or logos.
- Player photos: optional `photo` column in the sheet, files in the photos folder; the initials avatar is the fallback.
