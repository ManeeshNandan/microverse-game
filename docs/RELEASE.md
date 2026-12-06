# MicroVerse 1.0 release qualification

Scope: six playable organisms, four game modes, seven campaign missions, training, five biomes, three bosses, offline single-player, local progress and backup/import. No multiplayer or cloud sync.

Final source staging: v1.0.0. RC1 baseline `a1b23a217d4d9eb4ab2a7f35c88b3bf480e944de` passed all four jobs in [workflow 47674257592](https://github.com/ManeeshNandan/microverse-game/actions/runs/47674257592), including 71 unit tests and Chromium, Firefox and WebKit smoke checks. That evidence qualifies RC1 only. Final source must pass its own checks; a source version is not a published stable tag.

## Automated gates

- All engine/profile/campaign/save/backup/expansion/tutorial/stability/release tests and syntax checks pass on the exact candidate commit.
- Chromium, Firefox and WebKit smoke tests pass at desktop and mobile-sized viewports, with the server actually stopped before offline play. Firefox mobile-size testing is not mobile-browser emulation.
- Complete training, survival save/resume, progression, backup review/import and offline start are covered.
- High/critical test-dependency audit passes. Simulation benchmark logs host results; these are not mobile FPS measurements.

## Manual qualification

- Verify GitHub Pages URL serves the intended version over HTTPS and upgrades an existing installation without losing progress.
- On real iPhone Safari and Android Chrome, play survival, touch movement, dash, abilities, pause/resume, save and install/reopen offline. Test portrait and landscape.
- Play all seven campaign missions and test boss balancing. Record device/browser versions and any defects; assess frame pacing on representative phones.
- Resolve blocking defects. Confirm green checks on the exact final 1.0.0 source and record the manual qualification results. Create an annotated `v1.0.0` release tag and publish [release notes](RELEASE_NOTES.md) only after the gates are met. Never tag a failing or unverified commit as stable.

## Publishing

After verification, create a GitHub release targeting the exact qualified commit from the repository's Releases page, with tag `v1.0.0`, title `MicroVerse v1.0.0`, and the prepared release notes. Alternatively, locally fetch the repository, verify the target commit, run `git tag -a v1.0.0 <qualified-commit> -m "MicroVerse v1.0.0"` and `git push origin refs/tags/v1.0.0`, then publish the GitHub release. Do not move an existing tag.

## Known limitations

Local-only records, one explicit survival checkpoint, no server-side score validation, no automatic cloud sync. Users should export backups. Physical mobile-device testing and independent security/accessibility assessments are not automated.
