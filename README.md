# Menu Studio for Zen

Press **Ctrl + Alt + Shift + M** in a browser window to customize your right-click menus. Search for an action, uncheck it to hide it, or use Alt + Up / Down to move it. Clear the search to drag rows into place. Changes save automatically and apply the next time you open the menu.

## Context menu icons

Turn on **Menu icons** at the bottom of the editor or **Use Menu Studio icons in context menus** in Sine settings. The option starts off. It uses the same local Zen icons as the editor for supported commands and submenus. Native checkmarks, radio buttons, the page navigation strip and third-party commands are left alone. Turn it off to restore the original styling.

## Compact editor · 1.2.0

Choose a menu in the sidebar. Follow the numbered rows down the left column and continue at the top of the right column. The editor switches to one column in narrow windows. The active Zen theme supplies the accent, and the icons come from Zen’s built-in icon library.

Drag a row or focus its checkbox and press **Alt + Up / Down** to reorder. Rows without a grip are visibility-only controls. The editor and preview share one sequence based on Zen's native menu and your saved order. Turn off **Custom order** to see the native sequence without erasing your changes. **Reset order** restores Zen's native ordering.

**Preview menu** shows an approximation using the menu slots Zen has loaded. Unchecked actions remain in the editor so you can restore them. The preview skips them when customization is enabled. It includes context-dependent actions together, so the actual right-click menu can be shorter. Separator checkboxes affect the preview and the browser menu. Editor section dividers stay visible for navigation. Press Escape to go back, then Escape again to close.

## Install through Sine

1. In Zen, open Settings → Sine Mods. This is an unpublished JavaScript mod. Review [studio.uc.js](studio.uc.js) before allowing JavaScript from unofficial sources.
2. In the unpublished mod field, enter `techatoms7/Zen-Menu-Studio` and install it.
3. Restart Zen and open the editor with **Ctrl + Alt + Shift + M**. Press Escape to close it.

## Choose what you see

The editor and Sine preferences use the same settings. In the editor, a check means **show when available**. In Sine's **hide items** sections, a check means **hide**. All 242 action switches start with native visibility. The 24 sections cover tabs, Essentials, split view, folders, workspaces, links, text, images, media, PDF tools, downloads, bookmarks, history, extensions and toolbar commands.

- **Hide all dividers** affects every supported menu. **Hide here** affects the selected menu. Automatic cleanup removes leading, repeated and trailing separators by default.
- **Custom order** pauses or resumes your saved layouts. **Reset order** restores the selected menu's original order. **Show all** clears its item filters.
- **Enabled** temporarily turns off customization while keeping your choices.

## Scope and compatibility

The editor lists commands even if Zen only offers them in particular situations. Web content shares one order across page, link, selection and media contexts. You can move supported commands within their menu. The navigation row moves as a group. Its buttons and nested pinned-page commands have visibility controls only. Third-party entries, dynamically generated lists and website-owned menus are outside the ordering system.

Built against Zen 1.26b on Windows. The editor, preference changes, top-level tab separators and tab menu reordering were tested in an isolated Zen profile. Other menus and Sine installation still need live validation. If another mod changes the same menu, disable custom ordering first to isolate conflicts.

Settings are stored locally under `zenmenustudio.`. The script does not fetch remote code or send browsing data. Disable or remove the mod through Sine and restart Zen to unload it.
