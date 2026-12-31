# Design notes

How Atlaspuccin is meant to look, and why. The rules for changing it are in [`AGENTS.md`](../AGENTS.md). Update this file when you change something described here on purpose.

## Type and corners

- H1 to H6 use the normal text colour, whatever accent is picked.
- Reading text is 400, buttons are 500, and H4 to H6 and table headers are 600. Bases table headers match note tables.
- Callouts, note tables, and Bases and kanban cards use `--radius-l` (16px). Code blocks use `--radius-m` (10px), and inline code keeps Obsidian's own radius.

## Desktop window

- macOS translucency makes Obsidian's surfaces transparent with `!important`. The theme paints them again under the same condition, `body.is-translucent:not(.is-fullscreen)`. That and the macOS `.titlebar` are the only uses of `!important`.
- An opaque `.titlebar` on Windows or Linux hides the tab icons, though their right-click menus still work. That makes the cause easy to miss.
- Sidebar dividers use `--background-modifier-border`, because translucency replaces `--divider-color` with a see-through black. The resize handles keep their width and their accent colour on hover.
- The top row of sidebar tabs keeps its bottom divider. Rows further down (`.workspace-tabs:not(.mod-top)`) don't have one.
- Document tabs are pills because the tab strip's divider cut off Obsidian's flared corners. The active tab has a Surface 0 outline at the normal width. A stronger outline and a darker top bar were both tried and dropped.

## Folders and bookmarks

- By position, the ten hues repeat after ten top-level folders. The theme can only count the folders Obsidian has loaded, so colours can shift while scrolling a long list. CSS can't work around that.
- By number, the first digit picks the hue, or the second one after a leading zero. `10` and `15` match, and `01` and `02` don't.
- Subfolders keep their top folder's hue, shifted a little at each level.
- The first nine bookmark groups are coloured by position.
- Latte's hues are darkened so they stay readable. A new hue needs a darkened version too.

## Tables

- A thin outer border, a Mantle body, a Crust header and quiet lines between rows. There is no cell grid and no zebra striping.
- Cells have 8px by 12px of padding on desktop, and 6px by 10px on phones and tablets. Headers are 0.8em on desktop and 0.74rem on phones and tablets.
- The colours are Obsidian's own `--table-*` variables, so every native table reads the same values. The table selector only handles shape, borders and spacing.
- Borders are separate with no spacing, so the row backgrounds stay inside the rounded corners.
- Calendar and Bases tables are styled separately.

## Callouts, quotes and code

- Links and list markers in a callout take its colour, and links get the full colour on hover. In light mode, callout links and status text are darkened to at least 4.5:1.
- Lists directly inside a callout have no outer margin and 1px between items, so short ones stay compact.
- Quotes are muted, upright text with a 1px line and no background. They use Obsidian's own variables, so the editor and Reading view match.
- In the editor, code inside a list item hangs its first line by one `--list-indent`, so wrapped lines sit under the code. The language label stays inside the fence line, or it would cover the first line of code on phones.

## Phones and tablets

- They use the same backgrounds as desktop unless **Mobile AMOLED background** is on. That option only affects dark mode. It turns Base, Mantle and Crust black, and raises code, cards and controls so they stay visible.
- File explorer rows on phones are at least 32px high, with 18px icons and an 8px indent. They are centred, or Iconic's icons sit lower than the chevron and name.
- Phones hide the title in the view header to make room for the buttons. Tablets keep it.

## Accents

- Obsidian writes a custom accent to `body.style`, and sometimes a contrast colour with it. The dark text for palette accents only applies when there is no inline `--accent-h`, so those values are left alone.
- Dark flavours use dark text on all 14 accents. In Latte, mauve, red and blue keep white text for contrast.
- Tints use `--interactive-accent` with `color-mix()`. `--interactive-accent-rgb` is obsolete.

## Plugins

- **Calendar:** compact, with neutral selected and hovered days, muted dots and today in the accent colour. On phones it sits at the bottom of its pane, and short panes scroll instead of squashing it. In the main pane it is centred at the reading width.
- **Banners Reloaded:** the theme handles header and overflow spacing, and leaves banners draggable.
- **Bases:** card covers fade out towards the bottom on every device, in dark and light mode.
- **Maps:** on the default tiles, land is the flavour's Base and dark water is a step lighter, between Base and Surface 0. A filter pushes land to pure black or white, then the map is blended with the page. A Crust, Mantle or adjusted backdrop without the filter was tried and dropped, because the land turned grey. Tiles and markers share one canvas, so CSS can't recolour roads, water or labels one by one. Marker icons use the text colour for the accent, and popups have card corners. In black mode land is black and popups are raised.
- **Dataview:** wide tables scroll sideways on phones and tablets.
- **QuickAdd:** popup buttons on phones and tablets use Obsidian's own radius instead of the plugin's 6px.
- **Style Settings:** its tab keeps flat rows, because Obsidian's rounded setting groups bend its heading borders.

## Tokens that snippets may use

People's own CSS can rely on these, so don't rename or remove them without a reason:

- The `--atlas-*` palette.
- `--atlas-amoled-card`, `--atlas-amoled-control` and `--atlas-amoled-control-active`, the raised surfaces on the black background.
- `--atlas-table-outline-color`, which can hide a table's outer border and keep the lines between rows.
