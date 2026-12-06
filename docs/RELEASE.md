# MicroVerse 1.0 release qualification

Scope: six playable organisms, four game modes, seven campaign missions, training, five biomes, three bosses, offline single-player, local progress and backup/import. No multiplayer or cloud sync.

Candidate: v1.0.0-rc.1. Do not call it stable merely because a commit was pushed.

## Automated gates

- All engine/profile/campaign/save/backup/expansion/tutorial/stability/release tests and syntax checks pass on the exact candidate commit.
- Chromium, Firefox and WebKit smoke tests pass at desktop and mobile-sized viewports, with the server actually stopped before offline play. Firefox mobile-size testing is not mobile-browser emulation.
- Complete training, survival save/resume, progression, backup review/import and offline start are covered.
- High/critical test-dependency audit passes. Simulation benchmark logs host results; these are not mobile FPS measurements.

## Manual qualification

- Verify GitHub Pages URL serves the intended version over HTTPS and upgrades an existing installation without losing progress.
- On real iPhone Safari and Android Chrome, play survival, touch movement, dash, abilities, pause/resume, save and install/reopen offline. Test portrait and landscape.
- Play all seven campaign missions and test boss balancing. Record device/browser versions and any defects; assess frame pacing on representative phones.
- Resolve blocking defects. Update version and cache identifier, rerun the same checks on final 1.0.0 source, then create an annotated release tag and publish GitHub release notes. Never tag a failing or unverified commit as stable.

## Known limitations

Local-only records, one explicit survival checkpoint, no server-side score validation, no automatic cloud sync. Users should export backups. Physical mobile-device testing and independent security/accessibility assessments are not automated.
