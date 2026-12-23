# Feature specifications

Keep implementation context in this repository so future agents can resume work
without the original conversation or other repository checkouts.

Use the [workflow](../.specify/README.md) and its templates. Create a folder such
as `001-document-search/` for actual feature work, then update the index
below with relative links. A feature folder contains `spec.md`, `plan.md`,
`tasks.md`, and `handoff.md`; add supporting research/contracts only when useful.

| Feature | Status | Spec | Plan | Tasks | Handoff |
| --- | --- | --- | --- | --- | --- |
| 001 MVVM starter | Complete | [Spec](001-mvvm-starter/spec.md) | [Plan](001-mvvm-starter/plan.md) | [Tasks](001-mvvm-starter/tasks.md) | [Handoff](001-mvvm-starter/handoff.md) |

| 002 MCP catalog console | Implemented; integration pending | [Spec](002-mcp-console/spec.md) | [Plan](002-mcp-console/plan.md) | [Tasks](002-mcp-console/tasks.md) | [Handoff](002-mcp-console/handoff.md) |

Keep one row per feature, retain completed records for rationale, and update
status when work changes. Select work from the user's request and this index;
the largest folder number is not automatically the active feature.

| 003 Browser OAuth connection | Complete | [Spec](003-console-oauth/spec.md) | [Plan](003-console-oauth/plan.md) | [Tasks](003-console-oauth/tasks.md) | [Handoff](003-console-oauth/handoff.md) |

| 004 Workshop publishing | Implemented; live integration pending | [Spec](004-workshop-publishing/spec.md) | [Plan](004-workshop-publishing/plan.md) | [Tasks](004-workshop-publishing/tasks.md) | [Handoff](004-workshop-publishing/handoff.md) |

| 005 MCP Gateway migration | Implemented; integration pending | [Spec](005-mcp-gateway-migration/spec.md) | [Plan](005-mcp-gateway-migration/plan.md) | [Tasks](005-mcp-gateway-migration/tasks.md) | [Handoff](005-mcp-gateway-migration/handoff.md) |

| 006-publisher-options | Implemented; live integration pending | [Spec](006-publisher-options/spec.md) | [Plan](006-publisher-options/plan.md) | [Tasks](006-publisher-options/tasks.md) | [Handoff](006-publisher-options/handoff.md) |

| 007 Publisher MVVM refactor | Complete | [Spec](007-publisher-mvvm-refactor/spec.md) | [Plan](007-publisher-mvvm-refactor/plan.md) | [Tasks](007-publisher-mvvm-refactor/tasks.md) | [Handoff](007-publisher-mvvm-refactor/handoff.md) |

| 008 Unified Admin Publisher layout | Implemented; shell integration pending | [Spec](008-admin-publisher-layout/spec.md) | [Plan](008-admin-publisher-layout/plan.md) | [Tasks](008-admin-publisher-layout/tasks.md) | [Handoff](008-admin-publisher-layout/handoff.md) |

| 009 Publisher overview and AI wizard | Implemented; live shell integration pending | [Spec](009-publisher-overview-wizard/spec.md) | [Plan](009-publisher-overview-wizard/plan.md) | [Tasks](009-publisher-overview-wizard/tasks.md) | [Handoff](009-publisher-overview-wizard/handoff.md) |

| 010 Publisher design system migration | Complete | [Spec](010-design-system-migration/spec.md) | [Plan](010-design-system-migration/plan.md) | [Tasks](010-design-system-migration/tasks.md) | [Handoff](010-design-system-migration/handoff.md) |

| 011 Publishing journey | Implemented; live integration pending | [Spec](011-publishing-journey/spec.md) | [Plan](011-publishing-journey/plan.md) | [Tasks](011-publishing-journey/tasks.md) | [Handoff](011-publishing-journey/handoff.md) |

| 012 Receipt verification and reading layout | Complete | [Spec](012-receipt-verification/spec.md) | [Plan](012-receipt-verification/plan.md) | [Tasks](012-receipt-verification/tasks.md) | [Handoff](012-receipt-verification/handoff.md) |

- [013 — Workshop preparation skills and checks](013-workshop-preparation/spec.md): Implemented; production acceptance pending.

- [014 — Draft review layout](014-draft-review-layout/spec.md): Complete locally; not deployed.

| 015 Direct publisher | Deployed; routing smoke verified | [Spec](015-direct-publisher/spec.md) | [Plan](015-direct-publisher/plan.md) | [Tasks](015-direct-publisher/tasks.md) | [Handoff](015-direct-publisher/handoff.md) |

| 016 AI check repair | Deployed; live CTA verified | [Spec](016-ai-check-repair/spec.md) | [Plan](016-ai-check-repair/plan.md) | [Tasks](016-ai-check-repair/tasks.md) | [Handoff](016-ai-check-repair/handoff.md) |

| 017 Persistent workshop drafts | Deployed; live recovery verified | [Spec](017-persistent-drafts/spec.md) | [Plan](017-persistent-drafts/plan.md) | [Tasks](017-persistent-drafts/tasks.md) | [Handoff](017-persistent-drafts/handoff.md) |

| 018 Journey composition | Complete locally; not deployed | [Spec](018-journey-composition/spec.md) | [Plan](018-journey-composition/plan.md) | [Tasks](018-journey-composition/tasks.md) | [Handoff](018-journey-composition/handoff.md) |

Spec 011 brief workspace polish (2026-11-07): complete locally; baseline test failures
and authenticated responsive evidence recorded in its handoff. Not deployed.

Spec 014 review columns follow-up (2026-11-07): complete locally; isolated responsive
and sticky-scroll evidence plus baseline test limits in its handoff. Not deployed.

Spec 014 integrated outline/bounded checks follow-up (2026-11-07): complete locally;
selection and below-fold measurements recorded in handoff. Not deployed.

Production release 2026-11-08: brief and review layout follow-ups (011/014) deployed
in fa03543. All 113 tests and both deployment/validation workflows pass; see spec 011
production handoff for evidence. This supersedes prior local-only status notes.

- [019-static-deployment-cleanup](019-static-deployment-cleanup/spec.md): Static deployment cleanup; helper tests, Actions rollout and live Nginx entrypoints verified.

- [020 AI Publisher themes](020-publisher-themes/spec.md) · [Plan](020-publisher-themes/plan.md) · [Tasks](020-publisher-themes/tasks.md) · [Handoff](020-publisher-themes/handoff.md)
