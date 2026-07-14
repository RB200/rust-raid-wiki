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

Raid values are intended for current vanilla Rust and represent full destruction from the hard side where a building side applies. Fire damage can vary with placement.

## Data references

- [Official Rust item database](https://wiki.facepunch.com/rust/Items_Overview) for item names, recipes, and images.
- [RustHelp](https://rusthelp.com/) for current entity durability cross-checks.
- [Rustbench raid calculator](https://www.rustbench.com/tools/raid) for current vanilla sulfur and explosive counts.
