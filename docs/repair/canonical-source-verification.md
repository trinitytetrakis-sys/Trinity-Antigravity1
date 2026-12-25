# Canonical source verification (local candidate)

The owner-selected source is `trinitytetrakis-sys/Trinity-Antigravity1`; the prior `uscolective-byte/Trinity-antigravity` remains a retained original. The new source is allowed through the rebuild **verification-only** exact-repository gate. Both exact source identities are accepted for verification compatibility; foreign or lookalike names are rejected and checked-out SHA must match the requested SHA. The old manual version-upload authorization is preserved and its step now explicitly excludes the new source. Production self-deploy, Cloudflare routes and release permissions are not changed. No live upload or deployment was performed.

The independently versioned research service reports the `version` from its own package metadata on non-networked GET `/health`. The universal legacy check continues requiring the original release marker for the remaining historical stubs, while the research service is checked via a real local health response against its actual package version rather than pretending it runs legacy 10.3.0. Research requests and provider behavior are unchanged.

The hosted failure annotations identified the exact fetch gate, legacy root validation and dependency audit steps. Local regression checks are separate from hosted CI; dependency audit findings and live adversarial probes are not certified by these tests.
