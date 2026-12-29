# AGENTS.md (obsidian-atlaspuccin)

Catppuccin theme for Obsidian. `theme.css` is the whole theme, and there is no build step. This repository is the source: installed copies come from releases.

Read `docs/design.md` before changing how something looks. It explains the intended design, and what was tried and dropped.

## Checks

- `pnpm lint`: Obsidian's own theme lint rules. It must report no errors. The remaining warnings are known: `!important` against Obsidian's own `!important` on translucent windows, and `:has()` where no other selector works.
- `pnpm test`: reads `theme.css` as text and protects intended behaviour. Update it when you change that behaviour on purpose.
- Neither one renders anything. Check the result in Obsidian too: dark and light, desktop, phone and tablet, reading and editing. Use a demo vault, not a personal one.

## CSS rules

- Set native Obsidian variables before writing selectors. General variables go on `body`, palette colours under `.theme-dark` and `.theme-light`.
- Define each colour once, as an `--atlas-*` token.
- Do not load anything from the network, and do not bundle fonts.
- Do not add `!important`. If a rule loses, find the native rule or variable that wins. `:not(.a, .b)` counts as one class where `:not(.a):not(.b)` counts as two, so check specificity when merging them.
- Match Obsidian's mixed-case classes with `[class~="HyperMD-codeblock"]`, because the linter rejects them as class selectors.
- Use `.is-mobile` for phones and tablets, `.is-phone` for phones only, and `body:not(.is-mobile)` for desktop.
- Keep `::before` and `::after` in their own nested rules. Chromium drops a nested selector list that contains a pseudo-element.
- `--callout-color` is a plain colour since Obsidian 1.13. Never wrap it in `rgb()`. This is why `minAppVersion` is 1.13.0.

## Behaviour to keep

- The page uses Base, side panes and the top bar use Mantle, and only the icon ribbon uses Crust.
- Only macOS gets an opaque `.titlebar`. On Windows and Linux it sits above the tabs and would hide them.
- Desktop tabs are pills without dividers or flared corners. Stacked and mobile tabs stay native.
- Sidebar edges start below the top bar, and resize handles must keep working.
- Folders are coloured by position by default, without needing Style Settings. Number mode is opt-in and leaves unnumbered folders alone.
- The accent picked in Appearance wins over a palette accent.
- Do not block interaction with other plugins' elements.
- Keep personal vault and dashboard styles out of the theme.
- Keep only our own licence in `LICENSE`, or GitHub and the Obsidian directory cannot recognise it. Credit other work in `licenses/`.

## Screenshots

`screenshots/desktop-*` (1200 × 800) and `screenshots/mobile-*` (900 × 1600) are used in the README and in the Obsidian directory's gallery, which is updated by hand through **Edit listing**. Take them in a demo vault with unnumbered folders, in a focused window and without setting a font. Capture in a virtual KWin session (`kwin_wayland --virtual`), because Electron's headless mode picks a different font. Compare the text with the published images at full size. `screenshots/screenshot.png` is the thumbnail in Obsidian's own theme browser, loaded from `main`, so do not move it. The browser shows it at about 260px wide and shrinks anything above 640 × 320, so keep it at 512 × 288 and make it a poster: the theme name in large type above a light and dark window and two phones. Small interface text is unreadable at that size.

## Releases

1. Merge the change to `main`. Do not raise the version by hand. If the theme needs a newer Obsidian, raise `minAppVersion` in `manifest.json` in the same change.
2. Run the Release workflow from the Actions tab and pick patch, minor or major. It updates `manifest.json` and `versions.json` on `main`, then publishes the release.

If the version reached `main` but publishing failed, run it again with `current`. The workflow pushes with a deploy key, stored as the `RELEASE_DEPLOY_KEY` secret, because `main` only accepts pull requests.

The tag has no `v`, because Obsidian needs it to equal `version` exactly. Obsidian reads `manifest.json` from `main` and downloads the files from the matching release, so the two must always match.
