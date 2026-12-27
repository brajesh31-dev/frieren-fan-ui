# Security policy

## Supported versions

Historical published releases include v0.1.0 and v0.2.0. Proposed strict v0.3.0 is not asserted published. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/frieren-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).

## Strict artifact safety

Private source manifests preserve original gallery artwork, and old released neutral HTML/SVG packages and all 28 names/29 versions remain immutable. The strict new v0.3.0 covers only 25 audited generic JS/CSS controls with existing vetted type-only declarations plus umbrella, approved code-focused docs/license/metadata. Exclude artwork, neutral replacements, HTML/examples, named franchise values beyond identity, new declarations/media and both artistic-scene embedded custom components. Do not rewrite their runtime to force eligibility. Public npm staging deferred; distinguish archive prep, actual authorized named release/package and live Pages.

Inspect exact source file bytes and tar allowlist/export paths/version/scope, compute hash and offline install candidate with lifecycle scripts disabled. Browser installed proof requires actual installed JS/CSS response paths and matching bytes in individual/umbrella forms, authorized source markup/art separate test fixture only. Any host must review native DOM selectors, untrusted text, labels and isolated document; no real travel/navigation, survival, safety, bookings, actual currency or private records. Do not claim a new scan clean from historical verified result. Preserve security alerts and normal platform approvals; no old publisher, secret exposure or alternate destination workaround. Record exact current test result/date and SHA. See [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md).
