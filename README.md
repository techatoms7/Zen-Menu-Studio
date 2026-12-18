# Menu Studio for Zen · 1.9.0

Open **… → Menu Studio** directly below Zen’s **Settings**, or press **Ctrl + Alt + Shift + M**. Changes save automatically and apply the next time you open a menu. Escape closes the picker or preview first, then the editor.

## Menu row height

Select a menu in the sidebar and open **Row height** in the top bar. Uncheck **Zen default** to set the global height from 20 to 48 px. Uncheck **Use global** to choose a different height for the selected menu. Save to apply both settings. Restore either checkbox to return to the default or inherit the global setting.

The controls affect command rows. Separators and the tab Quick row keep their own spacing. The sample uses 30 px as an illustration when Zen controls the height. Very large icons may need taller rows.

## Application menu

Choose **App menu (…)** under Browser to edit the main panel opened by Zen’s three-dot button. Drag commands or separators, hide or restore them, and click a standard command icon to pick a replacement. Enable **Menu icons** to display replacements. Account and Zoom move as whole rows and keep their native controls. Custom parents are unavailable in this panel.

The panel uses visual ordering, so keyboard navigation can follow Zen’s original order. The editor uses the available commands in the current browser window. If you opened Studio by keyboard before Zen built the panel, open **…** once and return to Studio to include commands added by other mods. If you hide the Studio button, use **Ctrl + Alt + Shift + M** with the shortcut enabled.

## Quick row for tabs

Open **Tabs → Quick row** and select commands in the order you want them to appear. The icons at the top show your selection. Drag icons into position, or select one and use the left and right arrow buttons or keyboard arrows. Choose **Remove** for one item, or choose **Clear** and **Save** to switch off the row. Use **Preview menu** to see the result.

- **Icons per row** sets one to six columns. Extra commands wrap onto new rows. For example, ten commands at four columns make rows of four, four and two.
- **Quick row icon size** ranges from 12 to 32 px. It starts at the current menu icon size and becomes independent when you save the Quick row settings.
- **Quick row thickness** starts at the menu setting. Choose Light, Regular, Medium or Bold and save to set it independently.
- **Row height** ranges from 28 to 60 px (default 40 px). Rows only grow to fit the icon plus 4 px. Hover over an icon to see the command name.

When you right-click a tab, available actions fill the grid at the top. The editor marks each selected action with its position and retains its normal position for when you remove it from the row. Hidden commands and commands assigned to custom parents are skipped. Submenus and separators stay in the vertical list. The row uses Studio icons even when **Menu icons** is off.

## Menu animation

Open **Animation** and turn on **Enable menu animations**. Toggle menu opening, context menu closing and submenu opening separately. Choose Fade, Slide or Zoom. Slide follows the side where a submenu opens. Adjust opening duration (60–500 ms), closing duration (60–400 ms), slide distance (1–16 px) or zoom amount (1–16%). Use **Replay** to preview and **Save** to apply. Zen’s application menu supports opening only. Zen can skip the closing effect during immediate dismissal. Animation starts off and respects reduced motion.

## Custom parent menus

1. Select visible commands in a single menu with Ctrl-click or Shift-click. Click **New parent**. You can also start with no selection and choose entries in the dialog.
2. Enter a name and click the folder beside it to pick one of [195 icons](ICONS.md). Check the items to include, adjust their order with the arrows and click **Save**.
3. The parent row shows its icon, name, **Edit** and **Hide**. Drag the parent to reposition it. Click **Edit** to rename it, adjust membership, toggle individual commands or **Ungroup**. Click its icon to change it. Open **Preview menu** and expand the parent to check its contents.

The picker starts with hidden commands filtered out. **Show hidden menus** reveals them for this dialog only. Hidden members stay in existing parents when you save. Separators are visual dividers only in this picker. They remain movable in the main editor. Search **More** or **Others** in the icon picker for vertical dots, or **Menu** for horizontal dots.

Parents appear at their first member's position. Only commands available for the current right-click context appear. Empty parents stay hidden. Parent icons remain visible independently of the **Menu icons** switch for regular commands. Each command belongs to one custom parent at a time. Native submenus can be included. Custom parents cannot be nested inside one another. The navigation strip and fixed controls remain in their native locations. Ungrouping returns the commands to the current menu order. Undo and redo support parent edits.

## Arrange a menu

Choose a menu in the sidebar. Follow the numbers down the left column, then the right. Clear the search box to move commands. Turn on **Enabled** and **Custom order** to edit the order.

| Action | Control |
| --- | --- |
| Hide or restore a row | Click **Hide**. Scroll to **Hidden Menus** at the bottom and click **Show** to return it to its saved position. |
| Select one command or separator | Click its text, grip or horizontal line |
| Select separate rows | Ctrl-click each row |
| Select a range | Click the first row and Shift-click the last |
| Move a selection together | Drag any selected row to the insertion line, use the up/down buttons, or press Alt + Up / Down |
| Undo / redo | Ctrl + Z / Ctrl + Y or Ctrl + Shift + Z |
| Change one icon | Click the icon beside a command, then choose a replacement or **Default** |

A selection moves as one block in its existing order. **Clear** clears the selection. The editor keeps up to 80 undo steps in the current window, including changes to visibility, icons and order. History lasts until the window closes or the mod reloads. Text editing shortcuts work normally inside an active search.

**Reset order** asks for confirmation before restoring the native order for the current menu. Cancel leaves everything in place. **Show all** clears its individual command and separator filters. Turning off **Custom order** pauses reordering without deleting the saved sequence. Turning off **Enabled** pauses menu customizations.

## Separators and previews

Click **Hide** on a separator to move it to **Hidden Menus**. Restore it with **Show** or Undo. The two hide-all options temporarily override individual choices without erasing them. Separators in the parent picker remain non-interactive.

Drag existing separators just like commands. **Hide all separators** and **Hide in this menu** keep dividers editable as dashed lines. Automatic cleanup normally suppresses leading, trailing and repeated separators. Previously saved orders keep their divider slots until you edit the layout.

**Preview menu** follows the editor sequence and skips hidden commands when customization is active. Zen shows only actions applicable to the current context. It can generate additional actions when a menu opens. The page navigation buttons and nested pinned-page commands have fixed positions.

## Backups

Click **Backups** in the top bar. Keep the suggested local date and time or type a name, then click **Save backup**. Each snapshot includes all Menu Studio settings, including hidden rows, menu order, custom parents, the quick row, animation and icon choices. Zen stores separate JSON files in the current profile’s `menu-studio-backups` folder. Reusing a name creates another snapshot. Copy this folder separately before deleting the profile.

Select **Restore** beside a saved backup and confirm to replace the current settings. You can undo the restore in the same window.

## Icons

Click a command or parent icon to search [195 icons](ICONS.md) or browse by category. Options include new tab, search tabs, split view, synced tabs and sidebar variations.

Enable **Menu icons** to use Studio icons in the actual right-click menus. The option starts off. When enabled, size and thickness also apply to standard command icons in Zen’s **…** application menu. The application menu keeps Zen’s artwork unless you choose an icon replacement. Move the sidebar sliders to set size from 12 to 24 px and choose Light, Regular, Medium or Bold. The samples and preview reflect these settings. Thickness is an optical adjustment to the original Zen SVGs. **Reset icons** restores the default size and thickness. Use **Default** in the picker to undo an individual replacement.

Native checkmarks, radio buttons and the page navigation strip keep their built-in behavior. Some commands provided by other mods may have different names or layouts.

## What is covered

The 251 visibility settings cover tabs, folders, workspaces, page content, links, text, PDF, media, bookmarks, history, downloads, extensions and toolbar commands. Sine’s **hide items** switches also control individual commands.

- **Sidebar & Toolbar** covers the menu opened on empty space in Zen’s tab sidebar. Zen shares this menu with the toolbar. New Folder, Live Folder, Theme, Set Profile and compact-mode commands are included.
- **Tabs → Share submenu** controls the whole Share parent separately from **Share selected tabs**.
- **Group selected tabs** supports matching labels and identifiers. The command was absent in a clean Zen 1.26b profile and was tested with a temporary matching entry.
- Website-owned menus and arbitrary extension commands are outside the editor.

## Install

1. Open Zen Settings → Sine Mods. Review [studio.uc.js](studio.uc.js) before allowing JavaScript from unofficial sources.
2. Install the unpublished mod using `techatoms7/Zen-Menu-Studio`.
3. Restart Zen. For an existing installation, update in Sine and restart.

Tested in an isolated Zen 1.26b profile on Windows. Direct installation through Sine and interactions with other installed mods still need testing. Preferences stay under `zenmenustudio.`. The script uses local Zen assets and makes no network requests.
