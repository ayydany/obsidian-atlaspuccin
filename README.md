# Atlaspuccin

A Catppuccin theme for Obsidian. It stays close to how Obsidian already looks, and adds pill tabs, coloured folders and a black mode for phones.

![A recipe note in dark mode, with pill tabs and coloured folders](screenshots/desktop-1-overview.png)

## What it does

- All four Catppuccin flavours: Mocha, Macchiato or Frappé for dark mode, and Latte for light mode.
- It uses the accent colour you picked in Obsidian's Appearance settings, or you can go with one of the 14 Catppuccin ones.
- Tabs are rounded pills on desktop, with a bit of space between them. Stacked tabs keep Obsidian's own look.
- Each top-level folder gets a colour, and so does everything inside it. By default it goes by position, so you don't have to name your folders in any special way.
- If you number your folders, you can colour them by number instead, so each one keeps its colour when you add or move others. It works with `1`, `2`, `3`, with `01`, `02`, `03`, and with tens like `10 Projects` and `20 Areas`, which is handy for [Johnny.Decimal](https://johnnydecimal.com) or a numbered [PARA](https://fortelabs.com/blog/para/) setup. Folders without a number are left alone.
- Your first nine bookmark groups get colours too. You can turn all of these off if they're not your thing.
- Tables, callouts, code blocks and Bases cards are rounded too. Wide tables scroll sideways on phones and tablets.
- There's a fully black background for phones and tablets with OLED screens. It's off by default.

I've also styled a few plugins so they fit in: Calendar, Dataview, Banners Reloaded, Iconic, Folder notes, QuickAdd and Style Settings. You don't need any of them to use the theme.

## Screenshots

![One note split into Latte, Frappé, Macchiato and Mocha](screenshots/desktop-2-flavours.png)

![A library of game covers in a Bases cards view](screenshots/desktop-3-bases.png)

![Two coloured callouts, a Python code block and a table](screenshots/desktop-4-callouts.png)

| Note | Folders | Bases cards | Black background | Light mode |
| --- | --- | --- | --- | --- |
| ![A note on a phone](screenshots/mobile-1-note.png) | ![Folders coloured by position and by number on two phones](screenshots/mobile-2-folders.png) | ![Game covers on a phone](screenshots/mobile-3-bases.png) | ![A note on a black background](screenshots/mobile-4-black.png) | ![A note in light mode](screenshots/mobile-5-light.png) |

## Install

In Obsidian, go to **Settings → Appearance → Themes → Manage** and search for Atlaspuccin.

If you'd rather do it by hand, grab `theme.css` and `manifest.json` from the [latest release](https://github.com/ayydany/obsidian-atlaspuccin/releases/latest), put them in `.obsidian/themes/Atlaspuccin/` inside your vault, then pick the theme in **Settings → Appearance**.

You'll need Obsidian 1.13 or later. I test it on Linux, and with Obsidian's phone and tablet emulation.

## Options

You can change these with the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin:

| Option | Default |
| --- | --- |
| Dark flavor: Mocha, Macchiato or Frappé | Mocha |
| Palette accent: one of 14, or the Obsidian Appearance colour | Obsidian Appearance |
| Folder colors: by position or by number | By position |
| Neutral sidebar items (turns off folder and bookmark colours) | Off |
| Mobile AMOLED background | Off |

![The Atlaspuccin options in Style Settings, with the 14 accents](screenshots/desktop-5-style-settings.png)

If you've set a custom colour in Appearance, it wins over the palette accent, so reset it there first.

When colouring by position, the theme can only count the folders Obsidian has loaded, and it unloads the ones far off-screen. In a long list, the colours can change while you scroll. If that bothers you, number your folders and pick **By number**.

There are no fonts included, it just uses the ones you have set in Appearance.

## Development

The whole theme is in `theme.css`, so there's nothing to build. These run the checks:

```sh
pnpm install
pnpm lint
pnpm test
```

To release a change, merge it to `main`, then run the Release workflow from the Actions tab and pick patch, minor or major. It takes care of the version numbers.

## Support

If this helped you out, a coffee is always appreciated.

<a href="https://www.buymeacoffee.com/ayydany"><img src="https://raw.githubusercontent.com/ayydany/ayydany/main/assets/buy-me-a-coffee.svg" alt="Buy Me a Coffee" width="140" align="middle"></a> <a href="https://ko-fi.com/ayydany"><img src="https://storage.ko-fi.com/cdn/kofi5.png?v=6" alt="Buy Me a Coffee at ko-fi.com" width="140" align="middle"></a>

## Credits

The colours come from [Catppuccin](https://github.com/catppuccin/catppuccin), under the [MIT licence](licenses/Catppuccin.txt).

The game covers in the screenshots belong to their publishers and are only there as examples.

This is a personal project, and it's not affiliated with Catppuccin or Obsidian.

Released under the [MIT licence](LICENSE).
