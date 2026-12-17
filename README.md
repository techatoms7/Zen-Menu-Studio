# Menu Studio for Zen

Press **Ctrl + Alt + Shift + M** in a browser window to customize your right-click menus. Search for an action, uncheck it to hide it, or use the arrows to move it. Clear the search to drag rows into place. Changes save automatically and apply the next time you open the menu.

## Install through Sine

1. In Zen, open Settings → Sine Mods. This is an unpublished JavaScript mod. Review [studio.uc.js](studio.uc.js) before allowing JavaScript from unofficial sources.
2. In the unpublished mod field, enter `techatoms7/Zen-Menu-Studio` and install it.
3. Restart Zen and open the editor with **Ctrl + Alt + Shift + M**. Press Escape to close it.

## Choose what you see

The editor and Sine preferences use the same settings. In the editor, a check means **show when available**. In Sine's **hide items** sections, a check means **hide**. All 242 action switches start with native visibility. The 24 sections cover tabs, Essentials, split view, folders, workspaces, links, text, images, media, PDF tools, downloads, bookmarks, history, extensions and toolbar commands.

- **Hide all dividers** affects every supported menu. **Hide here** affects the selected menu. Automatic cleanup removes leading, repeated and trailing separators by default.
- **Custom order** pauses or resumes your saved layouts. **Reset order** restores the selected menu's original order. **Show all in menu** clears its item filters.
- **Enabled** temporarily turns off customization while keeping your choices.

## Scope and compatibility

The editor lists commands even if Zen only offers them in particular situations. Web content shares one order across page, link, selection and media contexts. You can move supported commands within their menu. The navigation row moves as a group. Its buttons and nested pinned-page commands have visibility controls only. Third-party entries, dynamically generated lists and website-owned menus are outside the ordering system.

Built against Zen 1.26b on Windows. The editor, preference changes, top-level tab separators and tab menu reordering were tested in an isolated Zen profile. Other menus and Sine installation still need live validation. If another mod changes the same menu, disable custom ordering first to isolate conflicts.

Settings are stored locally under `zenmenustudio.`. The script does not fetch remote code or send browsing data. Disable or remove the mod through Sine and restart Zen to unload it.