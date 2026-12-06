# MicroVerse

**Start microscopic. Evolve. Survive. Dominate.**

A mobile-first, open-source microscopic survival game. Explore a procedurally populated ecosystem, absorb nutrients, consume weaker organisms, escape predators and mutate your cell.

## Play

[Play MicroVerse](https://maneeshnandan.github.io/microverse-game/) after enabling GitHub Pages in the repository settings. No account, installation, backend or external assets required.



## Features

- Touch joystick, keyboard controls and a dash ability.
- 24 roaming AI organisms and 210 replenishing nutrients in a bounded arena.
- Four repeatable mutations: speed, vitality, metabolism and dash cooldown.
- Procedural world population, predator/prey interactions and personal best scores.
- Canvas graphics, optional synthesized sound and offline caching after the first successful online load.

| Action | Mobile | Desktop |
| --- | --- | --- |
| Move | Drag on arena | WASD / arrows |
| Dash | Dash button | Space |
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

## Deploy to GitHub Pages

Under Settings → Pages → Build and deployment, select **Deploy from a branch**, `main`, and `/ (root)`, then save. All runtime paths are relative and support project subdirectories. HTTPS or localhost is required for service workers.

## Architecture

`engine.mjs` contains deterministic simulation logic; `game.mjs` handles input, UI, rendering, sound and local score storage. `sw.js` and the web manifest provide offline caching and install metadata. No runtime dependencies.

## Release status

v0.1.0 is an initial playable prototype, not a production-qualified release. Multiplayer, boss organisms, biomes and persistent evolutionary trees are future scope. Browser support and mobile installation need broader real-device validation.

## Licence

MIT.