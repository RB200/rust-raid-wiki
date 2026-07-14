# Breach - Rust Raid Wiki

A dependency-free Rust raid reference with natural-language target search, current vanilla raid costs, quantity totals, and a compact raid-plan copier.

## Run

Open `index.html` directly in a browser. No install is required. For a local preview server, run:

```powershell
node scripts\server.js
```

## Test

```powershell
node scripts\test-data.js
node --check app.js
node --check data.js
```

Raid values were audited on July 13, 2026 for vanilla PC Rust. They represent full destruction from full health and the hard side where a building side applies. Explosive-ammo counts assume direct hits from an unmodified Semi-Automatic Rifle because the weapon's projectile damage can slightly change the required count. Fire damage can vary with placement.

## Data references

- [Official Rust item database](https://wiki.facepunch.com/rust/Items_Overview) for canonical item names and shortnames.
- [RustHelp](https://rusthelp.com/) for current crafting recipes, health, and raw-material cross-checks.
- [RustClash item database](https://wiki.rustclash.com/) for weapon-specific, game-derived durability values refreshed in July 2026.
- [WikiRust raid chart](https://wikirust.com/) for an independently verified July 2026 explosive-count cross-check.

Raw material totals recursively include crafted ingredients. For example, one rocket includes the materials in its gunpowder and ten explosives; workbench efficiency bonuses are not included.
