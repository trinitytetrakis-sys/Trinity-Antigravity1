# Locked dependency security repair — 2026-12-25

Actual official npm audit for six failed matrices on the new canonical source found these two advisories. This is a local compatible update; not a hosted CI run or deployment.

| Package directories | Dependency before → after | Advisory and exposure |
|---|---|---|
| Trinity, Capacity-Worker, Knowledge-Worker, Integrations-Worker | semver 7.8.5 → 7.8.6 | [GHSA-rfgr-cjwv-66j6 / CVE-2026-137201](https://github.com/advisories/GHSA-rfgr-cjwv-66j6), moderate; transitive dev-only through sharp. Denial-of-service requires untrusted ranges; actual service exposure not established. |
| contracts/tetrakis | semver 5.7.2 → 5.7.3 | Same moderate advisory; compiler transitive through solc, not marked dev in its lock. No external range parsing exposure demonstrated. |
| scripts/trinity-mcp-bridge | hono 4.13.16 → 4.13.26 | [GHSA-fchq-xxfc-3c5m / CVE-2026-154431](https://github.com/advisories/GHSA-fchq-xxfc-3c5m), low; transitive runtime through MCP SDK. AWS Lambda adapter routing defect, not shown to be used in the local Express/stdin bridge. Existing exact override was updated; SDK and node-server pin remain unchanged. |

All six patched lockfiles were independently re-audited with `npm audit --package-lock-only --audit-level=low` and zero findings were returned today, and each installed from official locked dependencies with lifecycle scripts disabled. No `--force`, new dependencies, major updates, production secrets, network deployment, or release guard change. The audit is a time-specific known-advisory check, not a guarantee of application security. Live post-deploy verification and hosted CI remain separate gates.
