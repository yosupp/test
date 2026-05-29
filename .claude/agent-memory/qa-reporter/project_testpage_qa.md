---
name: project_testpage_qa
description: QA findings for src/pages/test/TestPage.tsx vs Figma node 19-4637, run on 2026-05-29
metadata:
  type: project
---

QA run on 2026-05-29 against Figma node 19-4637 (iPhone 16 home screen).

Build: PASS. TypeCheck: PASS. No hardcoded hex/rgb in test page or component CSS.

Key warnings found:

1. Card.module.css — lg variant default background is --color-bg-card-brand (yellow). Figma Card/lg uses white (--color-bg-primary). TestPage does not override it, so Card/lg renders yellow instead of white.
2. TestPage.module.css — max-width: 393px is a hardcoded px value (justified as iPhone 16 frame constant, but technically violates token rules).
3. HomeIndicator.module.css — height: 21px, width: 139px, height: 5px are iOS system constants intentionally left without tokens (documented with comment).
4. Category section — only 3 items rendered; Figma may have more. Icon missing on items 2 and 3 (대출 한도, 공과금).
5. TabBarItem.module.css — uses --primitive-black-alpha-10 (primitive, not semantic token) for active state background.
6. SliderDot.tsx — inline styles with hardcoded size value (2.5px default) as a number without unit; renders as 2.5px via React style prop (unitless = px in React, acceptable).
7. BannerImage.module.css — width: 98px, height: 55px are hardcoded. No spacing token covers these illustration dimensions.

**Why:** Figma MCP tools (get_design_context, get_screenshot) were unavailable in this session; visual comparison done via code analysis only.
**How to apply:** On next QA run, verify Figma MCP availability before starting to get visual diff.
