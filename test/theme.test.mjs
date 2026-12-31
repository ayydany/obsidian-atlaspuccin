// Checks theme.css as text, so it needs no browser and no Obsidian.
import assert from "node:assert/strict";
import fs from "node:fs";

const read = name => fs.readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const manifest = JSON.parse(read("manifest.json"));
const versions = JSON.parse(read("versions.json"));
const css = read("theme.css");

assert.match(manifest.version, /^\d+\.\d+\.\d+$/, "Obsidian only accepts x.y.z versions");
assert.equal(manifest.name, "Atlaspuccin");
assert.equal(versions[manifest.version], manifest.minAppVersion);
assert.match(css, /body\.theme-dark\s*\{[^}]*--atlas-base:\s*#1e1e2e;/);
assert.match(css, /body\.theme-light\s*\{[^}]*--atlas-base:\s*#eff1f5;/);
assert.match(css, /--callout-radius:\s*var\(--radius-l\);/,
    "general callouts share the large 16px corner radius used by cards");
assert.match(css, /body\.is-mobile \[class~="quickAddModal"\] \.qa-prompt-actions\s*\{\s*--button-radius:\s*inherit;\s*\}/,
    "mobile QuickAdd popup actions inherit native button rounding instead of the plugin's 6px override");
assert.match(css, /(?:^|\n)\.bases-cards-cover\s*\{\s*mask-image:\s*linear-gradient\(to bottom, #000 50%, transparent\);\s*\}/,
    "Bases card covers fade on every platform instead of being gated to desktop");
assert.doesNotMatch(css, /body:not\(\.is-mobile\):not\(\.is-phone\):not\(\.is-tablet\) \.bases-cards-cover/);
assert.match(css, /body:is\(\.theme-dark, \.theme-light\)\s*\{[^}]*--bases-map-marker-icon-color:\s*var\(--text-on-accent\);/,
    "map marker icons stay readable on pastel accents, and the selector outranks the plugin's own body rule");
assert.match(css, /body\.theme-dark\s*\{[^}]*--bases-map-blend-mode:\s*screen;/,
    "dark map tiles take the flavor's tint");
assert.match(css, /\.theme-dark \.bases-map canvas\s*\{\s*filter:\s*contrast\(1\.19\);\s*\}\s*\.theme-light \.bases-map canvas\s*\{\s*filter:\s*brightness\(1\.07\);/,
    "land is pushed to black or white first, so it blends to exactly Base instead of gray");
assert.match(css, /body\.theme-light\s*\{[^}]*--bases-map-blend-mode:\s*multiply;/,
    "light map tiles take Latte's tint");
assert.match(css, /--blockquote-color:\s*var\(--text-muted\);/);
assert.match(css, /--blockquote-border-thickness:\s*1px;/);
assert.match(css, /--blockquote-border-color:\s*var\(--background-modifier-border-hover\);/,
    "quotes use a thin neutral rule rather than the palette accent");
assert.match(css, /\.markdown-rendered blockquote\s*\{[^}]*padding-inline-start:\s*1\.1em;/,
    "rendered quotes retain compact direction-aware indentation");
assert.match(css, /id: atlas-mobile-amoled[\s\S]*?type: class-toggle[\s\S]*?default: false/,
    "AMOLED mobile backgrounds are opt-in rather than the default");
assert.match(css, /body\.theme-dark\.atlas-mobile-amoled\.is-mobile\s*\{[^}]*--atlas-base:\s*#000;/,
    "AMOLED applies only to dark mobile devices with the toggle enabled");
assert.match(css, /body\.theme-dark\.atlas-mobile-amoled\.is-mobile\s*\{[^}]*--code-background:\s*var\(--atlas-surface0\);/,
    "borderless code blocks stay visible on AMOLED black instead of matching the page");
assert.match(css, /\.cm-line\[class~="HyperMD-codeblock"\]\[class~="HyperMD-list-line"\]\s*\{[^}]*padding-inline-start:\s*calc\(var\(--size-4-4\) \+ var\(--list-indent\)\);[^}]*text-indent:\s*calc\(-1 \* var\(--list-indent\)\);/,
    "editing-view code blocks inside lists keep left padding and wrap under the code");
assert.match(css, /(?:^|\n)\.markdown-source-view\.mod-cm6 \.code-block-flair\s*\{[^}]*top:\s*1px;[^}]*padding-block:\s*0;[^}]*line-height:\s*1\.3;[^}]*text-indent:\s*0;/,
    "the language label stays inside the fence line and does not inherit the hanging indent");
assert.doesNotMatch(css, /atlas-mobile-tonal/);
assert.match(css, /\.workspace-split\.mod-sidedock\s*\{[^}]*background-color:\s*var\(--background-secondary\) !important;/,
    "desktop sidebar surfaces remain darker even with native translucency");
assert.match(css, /\.workspace-split\.mod-sidedock\s*\{[^}]*--divider-color:\s*var\(--background-modifier-border\);/,
    "sidebar section separators use the shared border token instead of native translucent black");
assert.match(css, /--titlebar-background:\s*var\(--atlas-mantle\);/);
assert.match(css, /--tab-outline-color:\s*var\(--atlas-surface0\);/,
    "active-tab outlines retain the original Catppuccin Surface 0 tone");
assert.match(css, /body\.mod-macos:not\(\.is-mobile\) \.titlebar\s*\{[^}]*background-color:\s*var\(--titlebar-background\) !important;/);
assert.doesNotMatch(css, /body:not\(\.is-mobile\) \.titlebar[,\s{]/,
    "opaque titlebar override must not cover Windows/Linux frameless tabs");
assert.match(css, /\.workspace-tab-header-container,[\s\S]*?background-color:\s*var\(--titlebar-background\) !important;/,
    "desktop tab strips retain Mantle rather than the darker icon ribbon");
assert.match(css, /--ribbon-background:\s*var\(--atlas-crust\);/);
assert.match(css, /\.workspace-ribbon\.mod-primary::before\s*\{[^}]*background-color:\s*var\(--titlebar-background\) !important;/,
    "window-button backing matches the full top strip");
assert.match(css, /\.workspace-ribbon\.mod-primary\s*\{[^}]*background-color:\s*var\(--ribbon-background\) !important;/,
    "icon ribbon uses darker Crust");
assert.match(css, /\.workspace-ribbon\.mod-primary\s*\{[^}]*border-right-color:\s*var\(--background-modifier-border\);/,
    "icon ribbon uses the shared border token");
assert.doesNotMatch(css, /\.workspace-ribbon\.mod-left/,
    "Obsidian marks the left ribbon .mod-primary; .mod-left never matches");
assert.match(css, /body:is\(\.theme-dark, \.theme-light\)\.is-translucent:not\(\.is-fullscreen, \.is-mobile\)\s*\{/,
    "chrome !important repaints are scoped to the native macOS translucency override");
assert.match(css, /\.workspace-split\.mod-sidedock::after\s*\{[^}]*top:\s*var\(--header-height\);[^}]*width:\s*1px;[^}]*background-color:\s*var\(--background-modifier-border\);[^}]*pointer-events:\s*none;/,
    "both sidebar separators start below the tab strip and preserve resize interactions");
assert.match(css, /\.workspace-split\.mod-left-split::after\s*\{\s*right:\s*0;/);
assert.match(css, /\.workspace-split\.mod-right-split::after\s*\{\s*left:\s*0;/);
assert.match(css, /\.workspace-split\.mod-sidedock > \.workspace-leaf-resize-handle\s*\{[^}]*height:\s*calc\(100% - var\(--header-height\)\);/,
    "native sidebar resize borders stop below the top strip");
assert.match(css, /\.workspace-split\.mod-sidedock \.workspace-tabs:not\(\.mod-top\) \.workspace-tab-header-container\s*\{\s*border-bottom:\s*0;/,
    "only lower sidebar tab rows have no divider beneath their icons");
assert.doesNotMatch(css, /\.workspace-split\.mod-sidedock \.workspace-tab-header-container\s*\{\s*border-bottom:\s*0;/,
    "top sidebar tab rows retain their native divider");
assert.match(css, /body:not\(\.is-mobile\) \.mod-root \.workspace-tabs:not\(\.mod-stacked\)\s*\{[\s\S]*?& \.workspace-tab-header::before \{ display: none; \}\s*& \.workspace-tab-header::after \{ display: none; \}/,
    "desktop document tabs are floating pills without the native flared corners; stacked tabs stay native");
assert.match(css, /--tab-inner-background-hover: transparent;\s*--tab-divider-color: transparent;/,
    "pill tabs have no dividers between them");
assert.match(css, /& \.workspace-tab-header-container-inner\s*\{\s*gap: var\(--size-2-3\);/,
    "neighbouring pill tabs keep a visible space between them");
assert.doesNotMatch(css, /\.workspace-split\.mod-left-split\s*\{[^}]*border-right:/,
    "no full-height sidebar border cuts through the top bar");
assert.match(css, /id: atlas-sidebar-colors-off[\s\S]*?type: class-toggle[\s\S]*?default: false/);
assert.doesNotMatch(css, /--ctp-|--accent-color:/,
    "sidebar colors use namespaced theme tokens instead of old snippet globals");
const folderHues = ["pink", "mauve", "blue", "lavender", "sapphire",
    "teal", "green", "yellow", "peach", "muted"];
const folderRules = [...css.matchAll(/(&\[data-path\^="\d+"\][^{]*)\{\s*--atlas-sidebar-accent:\s*var\(--atlas-sidebar-(\w+)\)/g)]
    .map(([, selector, hue]) => ({ hue, prefixes: [...selector.matchAll(/\^="(\d+)"/g)].map((match) => match[1]) }));
// These rules have equal specificity, so the last match wins.
const folderHue = (path) => folderRules.findLast(({ prefixes }) => prefixes.some((prefix) => path.startsWith(prefix)))?.hue;
const styledFolders = css.match(/\.nav-folder-title:is\(\n([\s\S]*?)\n\) \{/)[1];
folderHues.forEach((hue, digit) => {
    const names = digit === 0 ? ["0 A", "00 A"] : [`${digit} A`, `0${digit} A`, `${digit}0 A`, `${digit}5 A`];
    for (const name of [...names, `${names[0]}/70 Nested`]) {
        assert.equal(folderHue(name), hue, `folder "${name}" is ${hue}`);
    }
    assert.ok(styledFolders.includes(`[data-path^="${digit}"]`), `folders starting with ${digit} get the row styles`);
});
for (const hue of folderHues.filter((name) => name !== "muted")) {
    assert.match(css, new RegExp(`--atlas-sidebar-${hue}: color-mix\\(`), `${hue} folders are darkened in light mode`);
}
assert.equal(folderHue("Unnumbered/10 A"), undefined, "unnumbered folders keep the native colour");
assert.match(css, /id: atlas-folder-colors\n[\s\S]*?type: class-select[\s\S]*?default: atlas-folder-colors-position\n/,
    "folders are coloured by position unless number is picked");
assert.match(css, /body:not\(\.atlas-sidebar-colors-off\):where\(\.atlas-folder-colors-number\) \.nav-folder-title \{/,
    "number hues are opt-in");
assert.match(css, /body:not\(\.atlas-sidebar-colors-off, \.atlas-folder-colors-number\) \.nav-files-container > div \{/,
    "position hues work without Style Settings and respect neutral sidebar items");
folderHues.forEach((hue, index) => {
    assert.ok(css.includes(`.nav-folder:nth-child(10n+${index + 1} of .nav-folder) { --atlas-sidebar-accent: var(--atlas-sidebar-${hue}); }`),
        `top-level folder ${index + 1} is ${hue} in position mode`);
});
assert.match(styledFolders, /:where\(body:not\(\.atlas-folder-colors-number\) \.nav-files-container\) \*/, "position mode shares the row styles");
assert.match(css, /body:not\(\.atlas-sidebar-colors-off\) \.workspace-leaf-content\[data-type="bookmarks"\]/);
assert.match(css, /body\.theme-dark:not\(\[style\*="--accent-h"\]\)/,
    "pastel palette text does not override native custom-accent contrast");
assert.doesNotMatch(css, /--accent-[hsl]:[^;]*!important/,
    "native Appearance accent overrides palette classes");
assert.match(css, /type: class-select[\s\S]*default: atlas-accent-obsidian/);
assert.match(css, /options:\s*- \{ label: Obsidian Appearance, value: atlas-accent-obsidian \}/,
    "native Appearance is the first palette option");
for (const mode of ["dark", "light"]) {
    const palette = css.match(new RegExp(`body\\.theme-${mode} \\{([^}]+)\\}`))[1];
    assert.doesNotMatch(palette, /--accent-[hsl]:/,
        "default palettes inherit the native Obsidian accent inputs");
}
for (let level = 1; level <= 6; level++) {
    assert.match(css, new RegExp(`--h${level}-color:\\s*var\\(--atlas-text\\);`),
        `H${level} follows neutral Catppuccin text rather than an accent`);
}
const atlasAccents = ["rosewater", "flamingo", "pink", "mauve", "red", "maroon",
    "peach", "yellow", "green", "teal", "sky", "sapphire", "blue", "lavender"];
for (const accent of atlasAccents) {
    for (const mode of ["dark", "light"]) {
        assert.ok(css.includes(`body.theme-${mode}.atlas-accent-${accent}`),
            `${mode} ${accent} accent exists`);
    }
    for (const flavor of ["macchiato", "frappe"]) {
        assert.ok(css.includes(`body.theme-dark.atlas-flavor-${flavor}.atlas-accent-${accent}`),
            `${flavor} ${accent} accent exists`);
    }
}
assert.match(css, /id: atlas-dark-flavor[\s\S]*?type: class-select[\s\S]*?default: atlas-flavor-mocha/,
    "dark flavor is a class-select defaulting to Mocha");
for (const flavor of ["mocha", "macchiato", "frappe"]) {
    assert.ok(css.includes(`value: atlas-flavor-${flavor}`), `${flavor} flavor option exists`);
}
assert.match(css, /body\.theme-dark\.atlas-flavor-macchiato\s*\{[^}]*--atlas-base:\s*#24273a;/);
assert.match(css, /body\.theme-dark\.atlas-flavor-frappe\s*\{[^}]*--atlas-base:\s*#303446;/);
const atlasTokens = ["base", "mantle", "crust", "surface0", "surface1", "surface2",
    "overlay0", "overlay1", "overlay2", "subtext0", "subtext1", "text",
    "rosewater", "flamingo", "pink", "mauve", "red", "maroon", "peach", "yellow",
    "green", "teal", "sky", "sapphire", "blue", "lavender"];
const paletteBlocks = {
    "theme-dark": css.match(/body\.theme-dark \{([^}]+)\}/)[1],
    "theme-light": css.match(/body\.theme-light \{([^}]+)\}/)[1],
    "flavor-macchiato": css.match(/body\.theme-dark\.atlas-flavor-macchiato \{([^}]+)\}/)[1],
    "flavor-frappe": css.match(/body\.theme-dark\.atlas-flavor-frappe \{([^}]+)\}/)[1],
};
for (const [name, palette] of Object.entries(paletteBlocks)) {
    for (const token of atlasTokens) {
        assert.match(palette, new RegExp(`--atlas-${token}:`), `${name} defines --atlas-${token}`);
    }
}
const inkRule = css.match(/body\.theme-dark:not\(\[style\*="--accent-h"\]\):is\(([^)]*)\),\s*body\.theme-light:not\(\[style\*="--accent-h"\]\):is\(([^)]*)\)/);
assert.ok(inkRule, "ink rule keeps the native custom-accent gating");
for (const accent of atlasAccents) {
    assert.ok(inkRule[1].includes(`.atlas-accent-${accent}`), `dark ink list includes ${accent}`);
}
for (const accent of ["mauve", "red", "blue"]) {
    assert.ok(!inkRule[2].includes(`.atlas-accent-${accent},`) && !inkRule[2].includes(`.atlas-accent-${accent}\n`),
        `light ink list keeps white text on ${accent}`);
}
for (const accent of ["rosewater", "flamingo", "pink", "maroon", "peach", "yellow",
    "green", "teal", "sky", "sapphire", "lavender"]) {
    assert.ok(inkRule[2].includes(`.atlas-accent-${accent}`), `light ink list includes ${accent}`);
}
assert.doesNotMatch(css, /rgba?\(var\(--callout-color\)/,
    "--callout-color is a color since Obsidian 1.13; wrapping it in rgb() is invalid and hides callout bullets");
assert.match(css, /:nth-child\(4\)[\s\S]*?min-width: 480px;/);
assert.match(css, /:nth-child\(6\)[\s\S]*?min-width: 640px;/);
assert.match(css, /:nth-child\(9\)[\s\S]*?min-width: 820px;/);
assert.match(css, /--table-text-size: 0\.82rem;\s*--table-header-size: 0\.74rem;/,
    "mobile tables use smaller body and header text");
assert.match(css, /& :is\(th, td\)\s*\{\s*padding: 6px 10px;/);
assert.match(css, /:is\(\.markdown-rendered table, \.markdown-source-view\.mod-cm6 \.cm-table-widget table\):not\(\.calendar, :where\(#calendar-container table\)\)\s*\{[^}]*border-collapse: separate;[^}]*border-spacing: 0;[^}]*border: 1px solid var\(--atlas-table-outline-color, var\(--table-border-color\)\);[^}]*border-radius: var\(--radius-l\);[^}]*overflow: hidden;/,
    "ordinary tables use rounded native-token surfaces without affecting Calendar");
assert.match(css, /--table-header-background:\s*var\(--background-secondary-alt\);/);
assert.match(css, /--table-background:\s*var\(--background-secondary\);/);
assert.match(css, /--table-header-size:\s*0\.8em;/);
assert.match(css, /& th\s*\{[^}]*font-size:\s*var\(--table-header-size\);/,
    "native and Dataview headers honor the smaller table-header size");
assert.match(css, /background-color:\s*var\(--table-background\);/);
assert.match(css, /& thead tr\s*\{\s*background-color:\s*var\(--table-header-background\);/);
assert.match(css, /& tbody tr:hover\s*\{\s*background-color:\s*var\(--table-row-background-hover\);/);
assert.match(css, /--table-row-alt-background:\s*transparent;/,
    "ordinary table bodies stay quiet rather than alternating stripe fills");
assert.match(css, /--table-column-alt-background:\s*transparent;/,
    "no column stripe fill: app.css paints even td cells with it, which hides the row hover on those columns");
assert.match(css, /& :is\(th, td\)\s*\{[^}]*padding: 8px 12px;[^}]*border: 0;[^}]*border-bottom: 1px solid var\(--table-border-color\);/,
    "table cells use comfortable spacing and horizontal-only separators");
assert.match(css, /& tbody tr:last-child > td\s*\{\s*border-bottom: 0;/,
    "the final row does not double the outer bottom border");
assert.match(css, /\.markdown-preview-view \.table-wrapper[\s\S]*?\.cm-table-widget\)\s*\{[^}]*overflow: auto hidden;/);
for (const color of ["red", "orange", "yellow", "green", "cyan", "blue", "purple", "pink"]) {
    assert.equal((css.match(new RegExp(`--color-${color}-rgb:`, "g")) || []).length, 4,
        `${color} callouts follow all four Catppuccin palettes (Mocha, Macchiato, Frappé, Latte)`);
}
assert.match(css, /body\.is-phone \.workspace-leaf:has\(\.banner-container\)[\s\S]*?pointer-events:\s*none;[\s\S]*?\.view-header > \* \{ pointer-events: auto;/);
assert.doesNotMatch(css, /\.view-(?:header-left|actions)::before/,
    "native Android header icons sit directly on the banner, without islands");
assert.doesNotMatch(css, /banner-container \*/,
    "the theme must not stop people from dragging a banner into position");
assert.match(css, /& \.markdown-preview-view\.banner-view-active \{\s*--view-top-spacing-markdown: 0px;/,
    "phone banner notes start at the top of the page");
assert.match(css, /body:not\(\.is-mobile\) \.workspace-leaf:has\(\.banner-view-active\)[\s\S]*?overflow-x:\s*hidden;/);
assert.match(css, /\.block-language-dataview:has\(> table\)[\s\S]*?\.block-language-dataviewjs:has\(> table\)[\s\S]*?overflow:\s*auto hidden;/);
assert.match(css, /body\.is-phone #calendar-container\s*\{[^}]*order:\s*100;[^}]*margin-top:\s*auto;[^}]*flex-shrink:\s*0;/,
    "phone Calendar remains bottom-aligned without shrinking");
assert.match(css, /body\.is-phone \.workspace-leaf-content\[data-type="calendar"\] \.view-content\s*\{[^}]*display:\s*flex;[^}]*padding-bottom:\s*max\(var\(--size-4-2\), env\(safe-area-inset-bottom, 0px\)\);/,
    "mobile bottom placement is Calendar-scoped and clears the safe area");
assert.match(css, /#calendar-container table\s*\{[^}]*table-layout:\s*fixed;[^}]*border-collapse:\s*separate;/);
assert.match(css, /#calendar-container\s*\{[^}]*--color-background-day-active:\s*var\(--background-modifier-hover\);[^}]*--color-dot:\s*var\(--text-faint\);/);
assert.match(css, /#calendar-container \.day\.today\s*\{[^}]*color:\s*var\(--text-accent\);/);
assert.match(css, /body\.theme-dark\.atlas-mobile-amoled\.is-mobile\s*\{[^}]*--atlas-amoled-card:\s*#0d0d0d;[^}]*--atlas-amoled-control:\s*var\(--atlas-surface0\);/,
    "AMOLED raised surfaces are theme tokens");
assert.match(css, /blockquote:has\(\+ \.block-language-dataviewjs\) \{ margin-bottom: 6px; \}/,
    "DataviewJS block spacing is generic theme styling");
assert.match(css, /--atlas-sky:\s*#89dceb;[\s\S]*?--atlas-sky:\s*#04a5e5;/);

assert.doesNotMatch(css, /\.is-(?:phone|tablet)\)|:is\(\.is-mobile, \.is-phone/,
    "Obsidian always sets is-mobile with is-phone/is-tablet, so device checks use is-mobile alone");
assert.equal((css.match(/#11111b/g) || []).length, 2, "#11111b is defined only as --atlas-ink and Mocha Crust");
assert.match(css, /body:is\(\.theme-dark, \.theme-light\)\s*\{[^}]*--table-background:\s*var\(--background-secondary\);[^}]*--table-row-alt-background:\s*transparent;/,
    "table colors are native variables, so HTML-embed tables match Markdown tables");

assert.match(css, /body\.is-phone :is\(\.nav-file-title, \.nav-folder-title\)\s*\{[^}]*align-items:\s*center;/,
    "phone explorer rows center chevron, Iconic icon and text (32px rows otherwise leave icons low)");
assert.match(css, /body\.is-phone \.nav-files-container \.tree-item-self > :is\(\.tree-item-icon, \.iconic-sidekick\)\s*\{[^}]*width:\s*18px;[^}]*height:\s*18px;/,
    "phone explorer icon sizing targets the classes Obsidian 1.15 and Iconic render");
assert.doesNotMatch(css, /\.nav-folder-collapse-indicator|\.nav-item-icon\b/,
    "Obsidian no longer renders .nav-folder-collapse-indicator or .nav-item-icon");
assert.match(css, /body\.is-phone \.nav-files-container\s*\{[^}]*--nav-item-children-margin-start:\s*8px;/,
    "phone explorer child indent uses the logical -start variable Obsidian reads");
assert.doesNotMatch(css, /--nav-item-children-(?:margin|padding)-left/,
    "legacy -left indent variables are ignored once Obsidian defines the -start ones");

assert.match(css, /--h4-weight: 600;\s*--h5-weight: 600;\s*--h6-weight: 600;/, "minor headings share one weight");
assert.match(css, /--bases-table-header-weight: var\(--table-header-weight\);/, "Bases headers match note tables");
assert.match(css, /\nbutton \{\s*font-weight: var\(--font-medium\);/, "native buttons match dashboard buttons");
assert.match(css, /\.cm-line\[class~="HyperMD-codeblock"\] \{\s*--code-radius: var\(--radius-m\);/, "code blocks use the middle radius");

assert.equal((css.match(/!important;/g) || []).length, 5,
    "!important only answers Obsidian's own !important rules for translucent windows");
assert.doesNotMatch(css, /\.nav-folder[^{]*:has\(/, "folder colors do not depend on :has()");
assert.doesNotMatch(css, /url\(|@import|\.dash-|--dash-/, "the theme loads nothing and holds no personal dashboard styles");
