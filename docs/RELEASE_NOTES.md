# MicroVerse v1.0.0

**Start microscopic. Evolve. Survive. Dominate.**

The first full feature set of MicroVerse is a mobile-first, client-only survival game with procedural ecosystems, evolutionary upgrades and offline gameplay.

## Highlights

- Six playable organisms with individual abilities and campaign-based unlocks.
- Survival, seven campaign missions, daily seeded challenges and 120-second Time Attack.
- Five biomes, three enemy archetypes, three bosses with telegraphed projectile attacks, and dynamic environmental events.
- Eight evolutionary mutations, twelve achievements, five cosmetic skins, three difficulty levels and a five-stage interactive training lab.
- Versioned survival checkpoints, lifetime statistics, local personal bests and portable JSON progress backups.
- Touch and keyboard controls, reduced-motion support, accessible progress indicators and optional sound, vibration and particles.
- Installable PWA metadata, scoped offline cache and no external runtime dependencies.

## Play and installation

Open the [GitHub Pages site](https://maneeshnandan.github.io/microverse-game/) after deployment, or serve a checked-out copy with `python -m http.server 8000` and visit http://localhost:8000. For offline use, first complete an online load and allow the service worker to install. Existing tabs may retain the previous cached version until closed and reopened.

## Upgrade and data

Existing local campaign, achievement, settings and checkpoint formats remain unchanged from RC1. Back up progress in Settings before upgrading. Checkpoints are device-local and are not included in progress backup files. No cloud synchronization or competitive online leaderboard is provided.

## Qualification

RC1 passed 71 automated tests, all three browser engine smoke jobs, and the pinned test-dependency audit. Final-source evidence must be assessed separately. Physical device and live deployment checks are recorded in the release qualification process; do not infer real-device compatibility from desktop emulation. See [release qualification](RELEASE.md) and [security policy](../SECURITY.md).

MIT licence. No payments, runtime packages or backend required.
