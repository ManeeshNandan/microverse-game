# Security

MicroVerse is a client-only game. There is no server API, account, payment, telemetry endpoint or online leaderboard. Device-local scores, achievements and imported backups are not trusted competitive records. Never include confidential information in a backup.

The release shell restricts scripts, connections, workers and manifests to its own origin through a CSP meta policy. Inline styles remain allowed for visual state; the policy does not provide HTTP-only controls such as frame-ancestors. Serve over HTTPS (localhost is acceptable for development). GitHub Pages does not expose custom response-header configuration in this project.

Checkpoint and backup parsing enforce version, size and allowlists; backup imports are reviewed and merged, and attempts are made to roll back storage writes on failure. Browser storage is not encrypted or tamper-proof. A failed storage operation or browser data eviction can lose local progress; export backups regularly.

## Reporting

Use the repository's private vulnerability reporting feature if enabled, or contact the maintainer privately. Do not publish exploitable details until they can be assessed. No security SLA is promised.

The runtime has no package dependencies. CI installs the exact browser-test package version and audits its dependency tree; this is not an independent penetration test.
