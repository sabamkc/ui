# 0001. Storybook site: script hashes and a narrow style exception

- **Status:** Accepted, 2026-12-14
- **Scope:** the Storybook site published at https://sabamkc.github.io/ui/. It does not apply to the package or to the onboarding form app.

## Context

The design sets a strict Content Security Policy for every site we ship:

```
default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'
```

GitHub Pages cannot send HTTP headers, so the policy is a `<meta>` tag in the page.

Storybook's static build puts inline scripts and inline styles in both of its HTML pages. Under the strict policy, the Storybook manager does not render at all. The browser blocks its inline scripts and styles (checked in Chromium, Storybook 11.0.2).

## Options considered

1. **Keep the strict policy.** Storybook does not work. Rejected.
2. **Hash the inline scripts, and allow inline styles** (chosen). Each inline script is allowed by its SHA-256 hash, which is generated after each build. `style-src` adds `'unsafe-inline'`.
3. **Hash the inline styles too.** Storybook writes some styles at runtime, and some elements carry inline `style` attributes. Hashes cannot cover those. Rejected for now.
4. **No policy on the Storybook site.** Storybook works, but there is no policy at all. Rejected, because option 2 costs one small post-build script.

## Decision

Option 2:

- **Scripts stay strict.** Only inline scripts from this build can run. `scripts/storybook-csp.mjs` computes their hashes after `storybook build`, and writes the policy into both pages.
- **Styles are relaxed.** `style-src 'self' 'unsafe-inline'`. This is the one exception, and it applies only to the Storybook site.
- **The app and the package keep the strict policy.** Nothing here changes `default-src 'self'; script-src 'self'; style-src 'self'` for them.

## Consequences

- The risk we accept: someone who can inject markup into Storybook (but not script) could restyle the docs. Storybook shows only our own components, so the impact is small.
- Injected script is still blocked. A test in Chromium confirmed this.
- Each build recomputes the hashes, so changes to Storybook's inline scripts need no manual update.
- After any Storybook upgrade, rerun the browser check: the manager renders, a story renders, and an injected inline script is blocked.
- Revisit the style exception if Storybook adds nonce support or moves its styles into files.

## Verification

- Built with `STORYBOOK_BASE=/ui/`, served under `/ui/`, loaded in Chromium.
- The manager renders with its sidebar. The story page renders with its input and no errors.
- An inline script added at runtime does not run.
- Firefox and Safari have not been checked.
