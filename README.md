# MicroVerse

**Start microscopic. Evolve. Survive. Dominate.**

A mobile-first, open-source microscopic survival game. Explore a procedurally populated ecosystem, absorb nutrients, consume weaker organisms, escape predators and mutate your cell.

## Play

[Play MicroVerse](https://maneeshnandan.github.io/microverse-game/) after enabling GitHub Pages in the repository settings. No account, installation, backend or external assets required.



## Features

- Touch joystick, keyboard controls and a dash ability.
- Three distinct biomes, toxic blooms and a live minimap.
- Abyss Leviathan boss encounters starting at generation 4. Dash into the boss to deal damage; each dash can hit once. Further encounters unlock three generations after a defeat.
- Five playable species: Amoeba (regeneration), Flagellate (venom slow), Tardigrade (shield), plus unlockable Ciliate (nutrient magnet) and Rotifer (overdrive).
- Five sequential campaign missions with fixed seeds, local completion records and species rewards.
- Lifetime statistics for ended runs, and a fictional in-game organism index.
- One explicit survival save checkpoint, preserving mutations, position, enemy population, boss state and deterministic RNG. Resume consumes the checkpoint; daily, campaign and Time Attack runs cannot be saved.
- 120-second Time Attack with fixed species and difficulty, independent local best score.
- Persistent sound, vibration and particle preferences.
- Relaxed, Normal and Hard difficulty; separate local best scores by difficulty.
- Four advanced mutation branches, each unlocked after two ranks in its prerequisite.
- Daily UTC seeded challenge (Amoeba, Normal, 2,000 points) with a separate local daily record; no online leaderboard.
- Ten achievements persisted locally in the Field Journal.
- Three AI archetypes: evasive grazers, fast hunters and heavy sentinels.
- Rotating bosses: Abyss Leviathan (three-shot volley), Crystal Warden (radial ring), Vortex Reaper (fast aimed lance). Telegraphs precede attacks; dash and shield block projectiles.
- Portable JSON progress backup (Settings → Backup & restore). Imports merge achievements and take maximum campaign/stat/score values instead of summing; imported preferences replace local ones. Up to 365 daily records are exported. Active checkpoints are excluded.
- Timed nutrient blooms, swift currents and spore storms.
- Five cosmetic skins (native plus four achievement unlocks) persisted on-device.
- 24 roaming AI organisms and 210 replenishing nutrients in a bounded arena.
- Four repeatable mutations: speed, vitality, metabolism and dash cooldown.
- Procedural world population, predator/prey interactions and personal best scores.
- Canvas graphics, optional synthesized sound and offline caching after the first successful online load.

| Action | Mobile | Desktop |
| --- | --- | --- |
| Move | Drag on arena | WASD / arrows |
| Dash | Dash button | Space |
| Special ability | Special button | E |
| Pause | Pause button | Escape |

## Run locally

Use Python 3 to serve the project directory:

```sh
python -m http.server 8000
```

Open http://localhost:8000. The game uses native ES modules and should be served over HTTP rather than opened from a file URL.

## Test

With Node.js 22 or newer:

```sh
node --test tests/*.test.mjs
```

Browser smoke tests (desktop and emulated mobile Chromium, including offline reload) run in CI. To run locally, install `playwright@1.58.2`, install Chromium with `npx playwright install chromium`, start the local server on port 8000, and run `node tests/browser-smoke.mjs`.

## Deploy to GitHub Pages

Under Settings → Pages → Build and deployment, select **Deploy from a branch**, `main`, and `/ (root)`, then save. All runtime paths are relative and support project subdirectories. HTTPS or localhost is required for service workers.

## Architecture

`engine.mjs` contains deterministic simulation logic; `game.mjs` handles input, UI, rendering, sound and local score storage. `sw.js` and the web manifest provide offline caching and install metadata. No runtime dependencies.

## Release status

v0.7.0 adds telegraphed boss projectiles, new achievements and progress backup/import. Survival checkpoints migrate from v1 to v2. Multiplayer and additional environmental hazards remain future scope. This is a development release. Browser support and mobile installation need broader real-device validation.

## Licence

MIT.