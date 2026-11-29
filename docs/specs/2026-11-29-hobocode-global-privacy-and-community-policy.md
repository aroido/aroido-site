# Hobocode global privacy and community policy update (2026-11-29)

Issue: [#22 — Hobocode public policy and support paths](https://github.com/aroido/aroido-site/issues/22)

## Source of truth

Hobocode account and community behavior in the Hobocode repository; existing public policy pages in `hobocode/`, `ko/hobocode/`, `ja/hobocode/`, and `zh-hans/hobocode/`; and the latest feature-use privacy specification, `docs/specs/2026-11-28-hobocode-feature-usage-privacy.md`.

## Change

Update the effective date to December 1, 2026 and align the English, Korean, Japanese, and Simplified Chinese privacy and terms pages with global sign-in/public memo launch:

- Account minimum age is 14 in the Korean App Store and 16 elsewhere; accounts below the applicable minimum are deleted.
- Add EEA/UK/Swiss processing purposes and legal bases, data subject rights and one-month contact response, complaint route, international transfer information, and public-copy persistence notice.
- Publish a Japanese-language external transmission summary for Firebase, Meta, PostHog, AdMob/UMP, Cloudflare and NAVER, including information categories and purposes.
- Explain the DSA contact point, supported languages, report intake, three-distinct-reporter automatic hiding, operator review, in-app reasons and appeal/result reply.
- Update sitemap `lastmod` for the privacy and terms routes in all four locales.

No EU or UK legal representative has been appointed; this update must not state otherwise.

## Acceptance

- All four locale privacy and terms pages state the same age threshold and moderation/appeal process in their language.
- EEA/UK/Swiss rights and transfer text is present, with no claim that a representative has been appointed.
- Japanese privacy page describes external transmissions and their recipients/purposes.
- Sitemap `lastmod` follows the repository Git-based generation convention.
- Localized output, Hobocode page/link checks, HTML validation and repository verification pass; commit is created on the task branch without pushing.

## Change history

- 2026-11-29: Added for the 0.1.10 global release and policy update.
