# Menu Studio for Zen · 1.4.2

Open **… → Menu Studio** directly below Zen’s **Settings**, or press **Ctrl + Alt + Shift + M**. Changes save automatically and apply the next time you open a menu. Escape closes the picker or preview first, then the editor.

## Custom parent menus

1. Select visible commands in a single menu with Ctrl-click or Shift-click. Click **New parent**. You can also start with no selection and choose entries in the dialog.
2. Enter a name and click the folder beside it to pick one of [109 icons](ICONS.md). Check the items to include, adjust their order with the arrows and click **Save**.
3. Drag the parent to reposition it. Click **Edit** to rename it, adjust membership, toggle individual commands or **Ungroup**. Click its icon to change it. Open **Preview menu** and expand the parent to check its contents.

The picker starts with hidden commands filtered out. **Show hidden menus** reveals them for this dialog only. Hidden members stay in existing parents when you save. Separators are visual dividers only in this picker. They remain movable in the main editor. Search **More** or **Others** in the icon picker for vertical dots, or **Menu** for horizontal dots.

Parents appear at their first member's position. Only commands available for the current right-click context appear. Empty parents stay hidden. Parent icons remain visible independently of the **Menu icons** switch for regular commands. Each command belongs to one custom parent at a time. Native submenus can be included. Custom parents cannot be nested inside one another. The navigation strip and fixed controls remain in their native locations. Ungrouping returns the commands to the current menu order. Undo and redo support parent edits.

## Arrange a menu

Choose a menu in the sidebar. Follow the numbers down the left column, then the right. Clear the search box to move commands. Turn on **Enabled** and **Custom order** to edit the order.

| Action | Control |
| --- | --- |
| Show or hide a command | Tick or untick its checkbox |
| Select one command or separator | Click its text, grip or horizontal line |
| Select separate rows | Ctrl-click each row |
| Select a range | Click the first row and Shift-click the last |
| Move a selection together | Drag any selected row to the insertion line, use the up/down buttons, or press Alt + Up / Down |
| Undo / redo | Ctrl + Z / Ctrl + Y or Ctrl + Shift + Z |
| Change one icon | Click the icon beside a command, then choose a replacement or **Default** |

A selection moves as one block in its existing order. **Clear** clears the selection. The editor keeps up to 80 undo steps in the current window, including changes to visibility, icons and order. History lasts until the window closes or the mod reloads. Text editing shortcuts work normally inside an active search.

**Reset order** restores the native layout for the current menu. **Show all** clears its individual command and separator filters. Turning off **Custom order** pauses reordering without deleting the saved sequence. Turning off **Enabled** pauses menu customizations.

## Separators and previews

Uncheck the box at the right end of a separator to hide only that line. Hidden lines stay dashed in the editor. Check a line to restore it, or use Undo. These choices are saved separately for each menu and follow the divider when you move it. The two hide-all options temporarily override individual checkboxes without erasing your choices. The parent picker still shows only non-interactive lines.

Drag existing separators just like commands. **Hide all separators** and **Hide in this menu** keep dividers editable as dashed lines. Automatic cleanup normally suppresses leading, trailing and repeated separators. Previously saved orders keep their divider slots until you edit the layout.

**Preview menu** follows the editor sequence and skips hidden commands when customization is active. Zen shows only actions applicable to the current context. It can generate additional actions when a menu opens. The page navigation buttons and nested pinned-page commands have fixed positions.

## Icons

Enable **Menu icons** to use Studio icons in the actual right-click menus. The option starts off. Move the sidebar sliders to set size from 12 to 24 px and choose Light, Regular, Medium or Bold. The samples and preview reflect these settings. Thickness is an optical adjustment to the original Zen SVGs. **Reset icons** restores the default size and thickness. Use **Default** in the picker to undo an individual replacement.

Native checkmarks, radio buttons and the page navigation strip keep their built-in behavior. Some commands provided by other mods may have different names or layouts.

## What is covered

The 251 visibility settings cover tabs, folders, workspaces, page content, links, text, PDF, media, bookmarks, history, downloads, extensions and toolbar commands. Sine’s **hide items** switches have the opposite sense to Studio’s visibility checkboxes.

- **Sidebar & Toolbar** covers the menu opened on empty space in Zen’s tab sidebar. Zen shares this menu with the toolbar. New Folder, Live Folder, Theme, Set Profile and compact-mode commands are included.
- **Tabs → Share submenu** controls the whole Share parent separately from **Share selected tabs**.
- **Group selected tabs** supports matching labels and identifiers. The command was absent in a clean Zen 1.26b profile and was tested with a temporary matching entry.
- Website-owned menus and arbitrary extension commands are outside the editor.

## Install

1. Open Zen Settings → Sine Mods. Review [studio.uc.js](studio.uc.js) before allowing JavaScript from unofficial sources.
2. Install the unpublished mod using `techatoms7/Zen-Menu-Studio`.
3. Restart Zen. For an existing installation, update in Sine and restart.

Tested in an isolated Zen 1.26b profile on Windows. Direct installation through Sine and interactions with other installed mods still need testing. Preferences stay under `zenmenustudio.`. The script uses local Zen assets and makes no network requests.
