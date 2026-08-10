# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Buyers, importers and partners looking at Nuterra Group as a supplier, plus anyone arriving from a search for the company. They want to know what is grown, at what scale, where, and how to make contact — in a couple of minutes of reading.

## Product Purpose

A single landing page for Nuterra Group: an agro-industrial operation working 200 hectares in the Republic of Moldova. The page states the scale, names the crops it wants to be known for, and routes the visitor to `office@nuterra.md`.

## Positioning

Two crops that demand opposite things: walnuts, which need years, and flat peaches, which need you present on the right day. The company positions itself as built around that difference.

## Capabilities and Constraints

- Roughly 200 hectares / "200 de acri" of fertile land in Moldova. (The Figma copy uses hectares in the hero and acres in the statement; both are transcribed as written.)
- Named products on this page: Nucă Chandler, Nucă Pescianski, Piersică plată.
- Broader stated activity: industrial orchards and walnut cultivation — peaches, plums, almonds, walnuts, apples and grapes.
- Active in agro-industry since 2012.
- Languages: RO (the Figma copy, verbatim), plus RU and EN translations. Switched client-side in the footer; `<html lang>` follows.

## Brand Commitments

- Name and wordmark: `NuterraGroup`, set in a high-contrast serif with "Nuterra" heavier than "Group".
- Contact: office@nuterra.md · str. Mateevici 31, Chisinau, Moldova · © 2012 NuterraGroup.
- **The Figma file `TtBnuEuMjcFaJfOOmqUWLM` node `1:2` is the design authority.** Match it; see DESIGN.md for what was interpreted rather than specified.

## Evidence on Hand

Real: five photographs exported from the Figma file, all copy in `lib/site.ts`, the contact details. The hero video is stock (Pexels 9062577, aerial farmland) standing in until Nuterra footage exists — it shows generic Eastern European farmland, not Nuterra land, and no copy claims otherwise.

Absent — must not be fabricated: yields, certifications, customers, export markets, prices, phone numbers, staff. Nothing beyond the Figma copy has been added to the page.

## Product Principles

1. The Figma is the spec. Changes to layout, type or colour go through it, not around it.
2. Copy lives in `lib/site.ts` and nowhere else.
3. Motion is enhancement only — the page is complete and readable before any of it runs.

## Open

- `Nucă Pescianski`'s description in the Figma is a note from the designer asking for the real reason the variety was chosen. It ships verbatim and needs replacing.
- The `<title>` and meta description stay Romanian: the language switch is client-side, so it cannot change server-rendered metadata. Localised metadata would need per-locale routes.

## Accessibility & Inclusion

No product-specific standard stated. Baseline: AA contrast (all page text is white on `ink`/photo scrim or `ink` on `paper`), keyboard-operable links, visible focus, and full reduced-motion support.
