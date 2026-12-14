# Stratagem

Stratagem is a Pokémon doubles strategy-coaching project.

## Project goals

- Analyze Pokémon teams and their strategic roles.
- Evaluate team matchups and possible leads.
- Compare battle decisions and explain risks and benefits.
- Provide post-battle coaching.
- Eventually integrate with Doubles Dojo as an advisor, not an autonomous player.

## Current status

This repository contains the initial static website scaffold. It does not yet contain the full Pokémon database, battle simulator, AI model, or cloud backend.

## Project layout

- `index.html` — website entry point
- `css/` — visual styling
- `js/app.js` — browser interface behavior
- `js/api.js` — future backend connection point
- `data/` — future Pokémon data files
- `engine/` — future deterministic battle and team analysis logic

## Development principles

1. Keep the project usable on modest devices and ordinary browsers.
2. Build and test deterministic Pokémon mechanics before relying on a language model.
3. Never put passwords, private tokens, or secret API keys in public browser code or this repository.
4. Keep player data private and request consent before sending it to external AI services.

## Run locally

Open `index.html` in a modern browser. The starter page is static and does not require a build step.
