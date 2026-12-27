# Atlaspuccin

A Catppuccin theme for Obsidian that stays close to the native app, with pill tabs, coloured folders and a black mode for phones.

![A recipe note in dark mode, with pill tabs and coloured folders](screenshots/desktop-1-overview.png)

## What it does

- **All four Catppuccin flavours.** Dark mode uses Mocha, Macchiato or Frappé, and light mode uses Latte.
- **Your accent colour.** It follows the colour you pick in Obsidian's Appearance settings, or you can choose one of the 14 Catppuccin accents.
- **Pill tabs** on desktop, similar to Firefox. Stacked tabs keep Obsidian's look.
- **Coloured folders and bookmarks.** Folders that start with `00`, `10`, `20`, `30`, `40`, `50`, `60`, `70` or `99` each get a colour, and so do your first nine bookmark groups. Other folders are left alone, and you can turn this off.
- **Rounded tables, callouts, code blocks and Bases cards.** Wide tables scroll sideways on phones and tablets.
- **Black background on phones and tablets**, for OLED screens. It is off by default.

It also has styles for the Calendar, Dataview, Banners Reloaded, Iconic, Folder notes, QuickAdd and Style Settings plugins. None of them are required.

## Screenshots

![One note split into Latte, Frappé, Macchiato and Mocha](screenshots/desktop-2-flavours.png)

![A library of game covers in a Bases cards view](screenshots/desktop-3-bases.png)

![Two coloured callouts, a Python code block and a table](screenshots/desktop-4-callouts.png)

| Note | Folders | Bases cards | Black background | Light mode |
| --- | --- | --- | --- | --- |
| ![A note on a phone](screenshots/mobile-1-note.png) | ![Coloured folders on a phone](screenshots/mobile-2-folders.png) | ![Game covers on a phone](screenshots/mobile-3-bases.png) | ![A note on a black background](screenshots/mobile-4-black.png) | ![A note in light mode](screenshots/mobile-5-light.png) |

## Install

In Obsidian, open **Settings → Appearance → Themes → Manage** and search for Atlaspuccin.

To install it by hand, download `theme.css` and `manifest.json` from the [latest release](https://github.com/ayydany/obsidian-atlaspuccin/releases/latest) into `.obsidian/themes/Atlaspuccin/` in your vault, then pick the theme in **Settings → Appearance**.

It needs Obsidian 1.13 or later. It is tested on Linux, and with Obsidian's phone and tablet emulation.

## Options

Install the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin to change these:

| Option | Default |
| --- | --- |
| Dark flavor: Mocha, Macchiato or Frappé | Mocha |
| Palette accent: one of 14, or the Obsidian Appearance colour | Obsidian Appearance |
| Mobile AMOLED background | Off |
| Neutral sidebar items (turns off folder and bookmark colours) | Off |

![The Atlaspuccin options in Style Settings, with the 14 accents](screenshots/desktop-5-style-settings.png)

A custom colour in Appearance wins over the palette accent, so reset it there first.

The theme does not include fonts. It uses the ones you choose in Appearance.

## Development

```sh
pnpm install
pnpm lint
pnpm test
```

To release a change, raise `version` in `manifest.json`, add it to `versions.json`, merge to `main`, then run the Release workflow from the Actions tab.

## Credits

- [Catppuccin](https://github.com/catppuccin/catppuccin) for the colour palette, under the [MIT licence](licenses/Catppuccin.txt).
- Mozilla Firefox for the tab shape. No Firefox code is included.

The game covers in the screenshots belong to their publishers and are only there as examples.

This is a personal project. It is not affiliated with Catppuccin, Obsidian or Mozilla.

Released under the [MIT licence](LICENSE).
