// Menu Studio | browser chrome only
(() => {
  if (document.documentURI !== 'chrome://browser/content/browser.xhtml') return;
  window.MenuStudio?.destroy();
  const {menus,groups} = {
  "menus": {
    "tabContextMenu": "Tabs",
    "contentAreaContextMenu": "Web content",
    "zenFolderActions": "Folders",
    "zenWorkspaceMoreActions": "Workspaces",
    "toolbar-context-menu": "Toolbar",
    "placesContext": "Bookmarks and history",
    "downloadsContextMenu": "Downloads",
    "unified-extensions-context-menu": "Extensions",
    "moveTabOptionsMenu": "Move tab",
    "closeTabOptions": "Close multiple tabs"
  },
  "groups": [
    {
      "menu": "tabContextMenu",
      "name": "Tabs · everyday actions",
      "items": [
        {
          "key": "hide.context_openANewTab",
          "label": "New tab",
          "ids": [
            "context_openANewTab"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context_reloadTab",
          "label": "Reload",
          "ids": [
            "context_reloadTab",
            "context_reloadSelectedTabs"
          ],
          "icon": "reload"
        },
        {
          "key": "hide.context_playTab",
          "label": "Play",
          "ids": [
            "context_playTab",
            "context_playSelectedTabs"
          ],
          "icon": "media-play"
        },
        {
          "key": "hide.context_toggleMuteTab",
          "label": "Mute or unmute",
          "ids": [
            "context_toggleMuteTab",
            "context_toggleMuteSelectedTabs"
          ],
          "icon": "media-mute"
        },
        {
          "key": "hide.context_pinTab",
          "label": "Pin",
          "ids": [
            "context_pinTab",
            "context_pinSelectedTabs"
          ],
          "icon": "pin"
        },
        {
          "key": "hide.context_unpinTab",
          "label": "Unpin",
          "ids": [
            "context_unpinTab",
            "context_unpinSelectedTabs"
          ],
          "icon": "unpin"
        },
        {
          "key": "hide.context_unloadTab",
          "label": "Unload",
          "ids": [
            "context_unloadTab"
          ],
          "icon": "moon-stars"
        },
        {
          "key": "hide.context_duplicateTab",
          "label": "Duplicate",
          "ids": [
            "context_duplicateTab",
            "context_duplicateTabs"
          ],
          "icon": "duplicate-tab"
        },
        {
          "key": "hide.context_bookmarkTab",
          "label": "Bookmark",
          "ids": [
            "context_bookmarkTab",
            "context_bookmarkSelectedTabs"
          ],
          "icon": "bookmark"
        },
        {
          "key": "hide.context_selectAllTabs",
          "label": "Select all tabs",
          "ids": [
            "context_selectAllTabs"
          ],
          "icon": "check"
        }
      ]
    },
    {
      "menu": "tabContextMenu",
      "name": "Tabs · Essentials and pinned tabs",
      "items": [
        {
          "key": "hide.context_zen-add-essential",
          "label": "Add to Essentials",
          "ids": [
            "context_zen-add-essential"
          ],
          "icon": "essential-add"
        },
        {
          "key": "hide.context_zen-remove-essential",
          "label": "Remove from Essentials",
          "ids": [
            "context_zen-remove-essential"
          ],
          "icon": "essential-remove"
        },
        {
          "key": "hide.context_zen-edit-tab-title",
          "label": "Rename tab",
          "ids": [
            "context_zen-edit-tab-title"
          ],
          "icon": "edit-theme"
        },
        {
          "key": "hide.context_zen-edit-tab-icon",
          "label": "Change icon",
          "ids": [
            "context_zen-edit-tab-icon"
          ],
          "icon": "paintbrush"
        },
        {
          "key": "hide.context_zen-edit-pinned-page",
          "label": "Edit pinned page submenu",
          "ids": [
            "context_zen-edit-pinned-page"
          ],
          "icon": "edit-theme"
        },
        {
          "key": "hide.context_zen-replace-pinned-url-with-current",
          "label": "Replace pinned URL with current URL",
          "ids": [
            "context_zen-replace-pinned-url-with-current"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context_zen-edit-pinned-url",
          "label": "Edit pinned URL",
          "ids": [
            "context_zen-edit-pinned-url"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context_zen-reset-pinned-tab",
          "label": "Reset pinned tab",
          "ids": [
            "context_zen-reset-pinned-tab"
          ],
          "icon": "arrow-rotate-anticlockwise"
        },
        {
          "key": "hide.context_zen-add-domain-to-routing",
          "label": "Add domain to routing",
          "ids": [
            "context_zen-add-domain-to-routing"
          ],
          "icon": "network"
        }
      ]
    },
    {
      "menu": "tabContextMenu",
      "name": "Tabs · organization and split view",
      "items": [
        {
          "key": "hide.context_zenMoveToFolder",
          "label": "Move to folder",
          "ids": [
            "context_zenMoveToFolder"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_zenSplitTabs",
          "label": "Split tabs",
          "ids": [
            "context_zenSplitTabs"
          ],
          "icon": "split"
        },
        {
          "key": "hide.context_zenShareSplitView",
          "label": "Share split view",
          "ids": [
            "context_zenShareSplitView"
          ],
          "icon": "share"
        },
        {
          "key": "hide.context_moveTabToSplitView",
          "label": "Move to split view",
          "ids": [
            "context_moveTabToSplitView"
          ],
          "icon": "split-layout"
        },
        {
          "key": "hide.context_separateSplitView",
          "label": "Separate split view",
          "ids": [
            "context_separateSplitView"
          ],
          "icon": "arrows-expand"
        },
        {
          "key": "hide.context_reverseSplitView",
          "label": "Reverse split view",
          "ids": [
            "context_reverseSplitView"
          ],
          "icon": "arrows-collapse"
        },
        {
          "key": "hide.context_moveTabToNewGroup",
          "label": "Move to new group",
          "ids": [
            "context_moveTabToNewGroup",
            "context_moveSplitViewToNewGroup"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_moveTabToGroup",
          "label": "Move to group",
          "ids": [
            "context_moveTabToGroup"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_addTabToGroup",
          "label": "Add to group",
          "ids": [
            "context_addTabToGroup"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_ungroupTab",
          "label": "Remove from group",
          "ids": [
            "context_ungroupTab",
            "context_ungroupSplitView"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_moveTabOptions",
          "label": "Move tab submenu",
          "ids": [
            "context_moveTabOptions"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.context_reopenInContainer",
          "label": "Reopen in container",
          "ids": [
            "context_reopenInContainer"
          ],
          "icon": "container-tab"
        }
      ]
    },
    {
      "menu": "tabContextMenu",
      "name": "Tabs · sharing and tools",
      "items": [
        {
          "key": "hide.context_shareSelectedTabs",
          "label": "Share tabs",
          "ids": [
            "context_shareSelectedTabs"
          ],
          "icon": "share"
        },
        {
          "key": "hide.context_sendTabToDevice",
          "label": "Send to device",
          "ids": [
            "context_sendTabToDevice"
          ],
          "icon": "send-to-device"
        },
        {
          "key": "hide.context_addNote",
          "label": "Add note",
          "ids": [
            "context_addNote"
          ],
          "icon": "signature"
        },
        {
          "key": "hide.context_editNote",
          "label": "Edit note",
          "ids": [
            "context_editNote"
          ],
          "icon": "signature"
        },
        {
          "key": "hide.context_askChat",
          "label": "Ask chatbot",
          "ids": [
            "context_askChat"
          ],
          "icon": "sparkles"
        },
        {
          "key": "hide.context_askChatSummarize",
          "label": "Summarize",
          "ids": [
            "context_askChatSummarize"
          ],
          "icon": "sparkles"
        },
        {
          "key": "hide.context_createAITab",
          "label": "Create AI tab",
          "ids": [
            "context_createAITab"
          ],
          "icon": "sparkles"
        },
        {
          "key": "hide.context_fullscreenAutohide",
          "label": "Auto-hide toolbars",
          "ids": [
            "context_fullscreenAutohide"
          ],
          "icon": "expand-sidebar"
        },
        {
          "key": "hide.context_fullscreenExit",
          "label": "Exit full screen",
          "ids": [
            "context_fullscreenExit"
          ],
          "icon": "fullscreen-exit"
        }
      ]
    },
    {
      "menu": "tabContextMenu",
      "name": "Tabs · closing",
      "items": [
        {
          "key": "hide.context_closeTab",
          "label": "Close tab",
          "ids": [
            "context_closeTab"
          ],
          "icon": "close"
        },
        {
          "key": "hide.context_closeDuplicateTabs",
          "label": "Close duplicate tabs",
          "ids": [
            "context_closeDuplicateTabs"
          ],
          "icon": "duplicate-tab"
        },
        {
          "key": "hide.context_closeTabOptions",
          "label": "Close multiple tabs submenu",
          "ids": [
            "context_closeTabOptions"
          ],
          "icon": "close-filled-round"
        },
        {
          "key": "hide.context_undoCloseTab",
          "label": "Reopen closed tab",
          "ids": [
            "context_undoCloseTab"
          ],
          "icon": "u-turn-to-left"
        }
      ]
    },
    {
      "menu": "moveTabOptionsMenu",
      "name": "Move tab submenu",
      "items": [
        {
          "key": "hide.context_moveToStart",
          "label": "Move to start",
          "ids": [
            "context_moveToStart"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.context_moveToEnd",
          "label": "Move to end",
          "ids": [
            "context_moveToEnd"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.context_openTabInWindow",
          "label": "Move to new window",
          "ids": [
            "context_openTabInWindow"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context_openTabInMiniWindow",
          "label": "Open in mini window",
          "ids": [
            "context_openTabInMiniWindow"
          ],
          "icon": "window"
        }
      ]
    },
    {
      "menu": "closeTabOptions",
      "name": "Close multiple tabs submenu",
      "items": [
        {
          "key": "hide.context_closeTabsToTheStart",
          "label": "Close tabs before",
          "ids": [
            "context_closeTabsToTheStart"
          ],
          "icon": "close"
        },
        {
          "key": "hide.context_closeTabsToTheEnd",
          "label": "Close tabs after",
          "ids": [
            "context_closeTabsToTheEnd"
          ],
          "icon": "close"
        },
        {
          "key": "hide.context_closeOtherTabs",
          "label": "Close other tabs",
          "ids": [
            "context_closeOtherTabs"
          ],
          "icon": "close"
        }
      ]
    },
    {
      "menu": "zenFolderActions",
      "name": "Folders",
      "items": [
        {
          "key": "hide.context_zenLiveFolderOptions",
          "label": "Live folder options",
          "ids": [
            "context_zenLiveFolderOptions"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_zenFolderRename",
          "label": "Rename",
          "ids": [
            "context_zenFolderRename"
          ],
          "icon": "signature"
        },
        {
          "key": "hide.context_zenFolderChangeIcon",
          "label": "Change icon",
          "ids": [
            "context_zenFolderChangeIcon"
          ],
          "icon": "paintbrush"
        },
        {
          "key": "hide.context_zenFolderUnloadAll",
          "label": "Unload all tabs",
          "ids": [
            "context_zenFolderUnloadAll"
          ],
          "icon": "moon-stars"
        },
        {
          "key": "hide.context_zenFolderNewSubfolder",
          "label": "New subfolder",
          "ids": [
            "context_zenFolderNewSubfolder"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_zenChangeFolderSpace",
          "label": "Move to workspace",
          "ids": [
            "context_zenChangeFolderSpace"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenFolderToSpace",
          "label": "Convert to workspace",
          "ids": [
            "context_zenFolderToSpace"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenShareFolder",
          "label": "Share folder",
          "ids": [
            "context_zenShareFolder"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_zenFolderUnpack",
          "label": "Unpack folder",
          "ids": [
            "context_zenFolderUnpack"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.context_zenFolderDelete",
          "label": "Delete folder",
          "ids": [
            "context_zenFolderDelete"
          ],
          "icon": "folder"
        }
      ]
    },
    {
      "menu": "zenWorkspaceMoreActions",
      "name": "Workspaces",
      "items": [
        {
          "key": "hide.context_zenEditWorkspace",
          "label": "Rename",
          "ids": [
            "context_zenEditWorkspace"
          ],
          "icon": "signature"
        },
        {
          "key": "hide.context_zenEditWorkspaceIcon",
          "label": "Change icon",
          "ids": [
            "context_zenEditWorkspaceIcon"
          ],
          "icon": "paintbrush"
        },
        {
          "key": "hide.context_zenChangeWorkspaceTheme",
          "label": "Change theme",
          "ids": [
            "context_zenChangeWorkspaceTheme"
          ],
          "icon": "palette"
        },
        {
          "key": "hide.context_zenWorkspacesOpenInContainerTab",
          "label": "Open in container",
          "ids": [
            "context_zenWorkspacesOpenInContainerTab"
          ],
          "icon": "container-tab"
        },
        {
          "key": "hide.context_zenManageWorkspaces",
          "label": "Manage workspaces",
          "ids": [
            "context_zenManageWorkspaces"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenUnloadWorkspace",
          "label": "Unload workspace",
          "ids": [
            "context_zenUnloadWorkspace"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenUnloadAllOtherWorkspace",
          "label": "Unload other workspaces",
          "ids": [
            "context_zenUnloadAllOtherWorkspace"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenSpaceLock",
          "label": "Space lock",
          "ids": [
            "context_zenSpaceLock"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.zen-panel-ui-workspaces-create",
          "label": "New workspace",
          "ids": [
            "zen-panel-ui-workspaces-create"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenShareWorkspace",
          "label": "Share workspace",
          "ids": [
            "context_zenShareWorkspace"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenDeleteWorkspace",
          "label": "Delete workspace",
          "ids": [
            "context_zenDeleteWorkspace"
          ],
          "icon": "sidebars-right"
        },
        {
          "key": "hide.context_zenSpaceRoutingSettings",
          "label": "Routing settings",
          "ids": [
            "context_zenSpaceRoutingSettings"
          ],
          "icon": "menu"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Page · navigation and tools",
      "items": [
        {
          "key": "hide.context-navigation",
          "label": "Entire navigation row",
          "ids": [
            "context-navigation"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-back",
          "label": "Back",
          "ids": [
            "context-back"
          ],
          "icon": "back"
        },
        {
          "key": "hide.context-forward",
          "label": "Forward",
          "ids": [
            "context-forward"
          ],
          "icon": "forward"
        },
        {
          "key": "hide.context-reload",
          "label": "Reload",
          "ids": [
            "context-reload"
          ],
          "icon": "reload"
        },
        {
          "key": "hide.context-stop",
          "label": "Stop",
          "ids": [
            "context-stop"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-bookmarkpage",
          "label": "Bookmark page",
          "ids": [
            "context-bookmarkpage"
          ],
          "icon": "bookmark"
        },
        {
          "key": "hide.context-savepage",
          "label": "Save page as",
          "ids": [
            "context-savepage"
          ],
          "icon": "save"
        },
        {
          "key": "hide.context-take-screenshot",
          "label": "Take screenshot",
          "ids": [
            "context-take-screenshot"
          ],
          "icon": "screenshot"
        },
        {
          "key": "hide.context-use-mini-window",
          "label": "Open in mini window",
          "ids": [
            "context-use-mini-window"
          ],
          "icon": "window"
        },
        {
          "key": "hide.context-sendpagetodevice",
          "label": "Send page to device",
          "ids": [
            "context-sendpagetodevice"
          ],
          "icon": "send-to-device"
        },
        {
          "key": "hide.frame",
          "label": "This frame submenu",
          "ids": [
            "frame"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-bidi-page-direction-toggle",
          "label": "Switch page direction",
          "ids": [
            "context-bidi-page-direction-toggle"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-viewsource",
          "label": "View page source",
          "ids": [
            "context-viewsource"
          ],
          "icon": "brackets-curly"
        },
        {
          "key": "hide.context-inspect-a11y",
          "label": "Inspect accessibility properties",
          "ids": [
            "context-inspect-a11y"
          ],
          "icon": "inspector"
        },
        {
          "key": "hide.context-inspect",
          "label": "Inspect",
          "ids": [
            "context-inspect"
          ],
          "icon": "inspector"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Links · open",
      "items": [
        {
          "key": "hide.context-zenOpenLinkInGlance",
          "label": "Open in Glance",
          "ids": [
            "context-zenOpenLinkInGlance"
          ],
          "icon": "popup"
        },
        {
          "key": "hide.context-zenSplitLink",
          "label": "Split link in new tab",
          "ids": [
            "context-zenSplitLink"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-openlinkincurrent",
          "label": "Open in current tab",
          "ids": [
            "context-openlinkincurrent"
          ],
          "icon": "tab"
        },
        {
          "key": "hide.context-openlinkintab",
          "label": "Open in new tab",
          "ids": [
            "context-openlinkintab"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context-openlinkinsplitview",
          "label": "Open in split view",
          "ids": [
            "context-openlinkinsplitview"
          ],
          "icon": "split"
        },
        {
          "key": "hide.context-openlinkincontainertab",
          "label": "Open in container tab",
          "ids": [
            "context-openlinkincontainertab"
          ],
          "icon": "container-tab"
        },
        {
          "key": "hide.context-openlinkinusercontext-menu",
          "label": "Container submenu",
          "ids": [
            "context-openlinkinusercontext-menu"
          ],
          "icon": "container-tab"
        },
        {
          "key": "hide.context-openlink",
          "label": "Open in new window",
          "ids": [
            "context-openlink"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context-openlinkprivate",
          "label": "Open in private window",
          "ids": [
            "context-openlinkprivate"
          ],
          "icon": "private-window"
        },
        {
          "key": "hide.context-openlinksmartwindow",
          "label": "Open in Smart Window",
          "ids": [
            "context-openlinksmartwindow"
          ],
          "icon": "window"
        },
        {
          "key": "hide.context-previewlink",
          "label": "Preview link",
          "ids": [
            "context-previewlink"
          ],
          "icon": "link"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Links · save and share",
      "items": [
        {
          "key": "hide.context-bookmarklink",
          "label": "Bookmark link",
          "ids": [
            "context-bookmarklink"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-savelink",
          "label": "Save link as",
          "ids": [
            "context-savelink"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-copylink",
          "label": "Copy link",
          "ids": [
            "context-copylink"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-stripOnShareLink",
          "label": "Copy clean link",
          "ids": [
            "context-stripOnShareLink"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-copyemail",
          "label": "Copy email address",
          "ids": [
            "context-copyemail"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context-copyphone",
          "label": "Copy phone number",
          "ids": [
            "context-copyphone"
          ],
          "icon": "edit-copy"
        },
        {
          "key": "hide.context-sendlinktodevice",
          "label": "Send link to device",
          "ids": [
            "context-sendlinktodevice"
          ],
          "icon": "link"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Selected text",
      "items": [
        {
          "key": "hide.context-searchselect",
          "label": "Search the web",
          "ids": [
            "context-searchselect"
          ],
          "icon": "search-glass"
        },
        {
          "key": "hide.context-searchselect-private",
          "label": "Search privately",
          "ids": [
            "context-searchselect-private"
          ],
          "icon": "private-window"
        },
        {
          "key": "hide.context-translate-selection",
          "label": "Translate selection",
          "ids": [
            "context-translate-selection"
          ],
          "icon": "translations"
        },
        {
          "key": "hide.context-print-selection",
          "label": "Print selection",
          "ids": [
            "context-print-selection"
          ],
          "icon": "print"
        },
        {
          "key": "hide.context-copy-link-to-highlight",
          "label": "Copy link to highlight",
          "ids": [
            "context-copy-link-to-highlight"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-copy-clean-link-to-highlight",
          "label": "Copy clean link to highlight",
          "ids": [
            "context-copy-clean-link-to-highlight"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-remove-highlight",
          "label": "Remove highlight",
          "ids": [
            "context-remove-highlight"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.context-turn-on-highlight-menu",
          "label": "Enable highlight menu",
          "ids": [
            "context-turn-on-highlight-menu"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-viewpartialsource-selection",
          "label": "View selection source",
          "ids": [
            "context-viewpartialsource-selection"
          ],
          "icon": "check"
        },
        {
          "key": "hide.context-ask-chat",
          "label": "Ask chatbot",
          "ids": [
            "context-ask-chat"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-create-aitab",
          "label": "Create AI tab",
          "ids": [
            "context-create-aitab"
          ],
          "icon": "tab"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Editing and spelling",
      "items": [
        {
          "key": "hide.context-undo",
          "label": "Undo",
          "ids": [
            "context-undo"
          ],
          "icon": "u-turn-to-left"
        },
        {
          "key": "hide.context-redo",
          "label": "Redo",
          "ids": [
            "context-redo"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-cut",
          "label": "Cut",
          "ids": [
            "context-cut"
          ],
          "icon": "edit-cut"
        },
        {
          "key": "hide.context-copy",
          "label": "Copy",
          "ids": [
            "context-copy"
          ],
          "icon": "edit-copy"
        },
        {
          "key": "hide.context-paste",
          "label": "Paste",
          "ids": [
            "context-paste"
          ],
          "icon": "edit-paste"
        },
        {
          "key": "hide.context-paste-no-formatting",
          "label": "Paste without formatting",
          "ids": [
            "context-paste-no-formatting"
          ],
          "icon": "edit-paste"
        },
        {
          "key": "hide.context-delete",
          "label": "Delete",
          "ids": [
            "context-delete"
          ],
          "icon": "trash"
        },
        {
          "key": "hide.context-selectall",
          "label": "Select all",
          "ids": [
            "context-selectall"
          ],
          "icon": "check"
        },
        {
          "key": "hide.context-add-engine",
          "label": "Add search engine",
          "ids": [
            "context-add-engine"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context-bidi-text-direction-toggle",
          "label": "Switch text direction",
          "ids": [
            "context-bidi-text-direction-toggle"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.spell-check-enabled",
          "label": "Check spelling",
          "ids": [
            "spell-check-enabled"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.spell-add-to-dictionary",
          "label": "Add to dictionary",
          "ids": [
            "spell-add-to-dictionary"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.spell-undo-add-to-dictionary",
          "label": "Undo dictionary addition",
          "ids": [
            "spell-undo-add-to-dictionary"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.spell-dictionaries",
          "label": "Languages",
          "ids": [
            "spell-dictionaries"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.spell-add-dictionaries-main",
          "label": "Add dictionaries",
          "ids": [
            "spell-add-dictionaries-main"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.spell-no-suggestions",
          "label": "No spelling suggestions",
          "ids": [
            "spell-no-suggestions"
          ],
          "icon": "menu"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Passwords and autofill",
      "items": [
        {
          "key": "hide.fill-login",
          "label": "Fill login",
          "ids": [
            "fill-login"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.fill-login-generated-password",
          "label": "Generate password",
          "ids": [
            "fill-login-generated-password"
          ],
          "icon": "passwords"
        },
        {
          "key": "hide.use-relay-mask",
          "label": "Use email mask",
          "ids": [
            "use-relay-mask"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.manage-saved-logins",
          "label": "Manage saved logins",
          "ids": [
            "manage-saved-logins"
          ],
          "icon": "save"
        },
        {
          "key": "hide.context-reveal-password",
          "label": "Reveal password",
          "ids": [
            "context-reveal-password"
          ],
          "icon": "passwords"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Images",
      "items": [
        {
          "key": "hide.context-viewimage",
          "label": "Open image in new tab",
          "ids": [
            "context-viewimage"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context-reloadimage",
          "label": "Reload image",
          "ids": [
            "context-reloadimage"
          ],
          "icon": "reload"
        },
        {
          "key": "hide.context-saveimage",
          "label": "Save image as",
          "ids": [
            "context-saveimage"
          ],
          "icon": "camera"
        },
        {
          "key": "hide.context-copyimage-contents",
          "label": "Copy image",
          "ids": [
            "context-copyimage-contents"
          ],
          "icon": "camera"
        },
        {
          "key": "hide.context-copyimage",
          "label": "Copy image link",
          "ids": [
            "context-copyimage"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-sendimage",
          "label": "Email image",
          "ids": [
            "context-sendimage"
          ],
          "icon": "camera"
        },
        {
          "key": "hide.context-imagetext",
          "label": "Copy text from image",
          "ids": [
            "context-imagetext"
          ],
          "icon": "camera"
        },
        {
          "key": "hide.context-viewimageinfo",
          "label": "View image info",
          "ids": [
            "context-viewimageinfo"
          ],
          "icon": "camera"
        },
        {
          "key": "hide.context-viewimagedesc",
          "label": "View image description",
          "ids": [
            "context-viewimagedesc"
          ],
          "icon": "camera"
        },
        {
          "key": "hide.context-visual-search",
          "label": "Visual search",
          "ids": [
            "context-visual-search"
          ],
          "icon": "search-glass"
        },
        {
          "key": "hide.context-setDesktopBackground",
          "label": "Set as desktop background",
          "ids": [
            "context-setDesktopBackground"
          ],
          "icon": "back"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "Video and audio",
      "items": [
        {
          "key": "hide.context-media-play",
          "label": "Play or pause",
          "ids": [
            "context-media-play",
            "context-media-pause"
          ],
          "icon": "media-play"
        },
        {
          "key": "hide.context-media-mute",
          "label": "Mute or unmute",
          "ids": [
            "context-media-mute",
            "context-media-unmute"
          ],
          "icon": "media-mute"
        },
        {
          "key": "hide.context-media-playbackrate",
          "label": "Playback speed",
          "ids": [
            "context-media-playbackrate"
          ],
          "icon": "media-play"
        },
        {
          "key": "hide.context-media-loop",
          "label": "Loop",
          "ids": [
            "context-media-loop"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-video-fullscreen",
          "label": "Full screen",
          "ids": [
            "context-video-fullscreen"
          ],
          "icon": "fullscreen"
        },
        {
          "key": "hide.context-leave-dom-fullscreen",
          "label": "Exit full screen",
          "ids": [
            "context-leave-dom-fullscreen"
          ],
          "icon": "fullscreen"
        },
        {
          "key": "hide.context-media-hidecontrols",
          "label": "Show or hide controls",
          "ids": [
            "context-media-hidecontrols",
            "context-media-showcontrols"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-viewvideo",
          "label": "Open video in new tab",
          "ids": [
            "context-viewvideo"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.context-video-pictureinpicture",
          "label": "Picture-in-picture",
          "ids": [
            "context-video-pictureinpicture"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-video-saveimage",
          "label": "Save frame as image",
          "ids": [
            "context-video-saveimage"
          ],
          "icon": "camera"
        },
        {
          "key": "hide.context-savevideo",
          "label": "Save video",
          "ids": [
            "context-savevideo"
          ],
          "icon": "save"
        },
        {
          "key": "hide.context-saveaudio",
          "label": "Save audio",
          "ids": [
            "context-saveaudio"
          ],
          "icon": "save"
        },
        {
          "key": "hide.context-copyvideourl",
          "label": "Copy video link",
          "ids": [
            "context-copyvideourl"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-copyaudiourl",
          "label": "Copy audio link",
          "ids": [
            "context-copyaudiourl"
          ],
          "icon": "link"
        },
        {
          "key": "hide.context-sendvideo",
          "label": "Email video",
          "ids": [
            "context-sendvideo"
          ],
          "icon": "video-fill"
        },
        {
          "key": "hide.context-sendaudio",
          "label": "Email audio",
          "ids": [
            "context-sendaudio"
          ],
          "icon": "media-play"
        },
        {
          "key": "hide.context-media-eme-learnmore",
          "label": "Learn about protected content",
          "ids": [
            "context-media-eme-learnmore"
          ],
          "icon": "menu"
        }
      ]
    },
    {
      "menu": "contentAreaContextMenu",
      "name": "PDF viewer",
      "items": [
        {
          "key": "hide.context-pdfjs-comment-selection",
          "label": "Comment",
          "ids": [
            "context-pdfjs-comment-selection"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-pdfjs-highlight-selection",
          "label": "Highlight",
          "ids": [
            "context-pdfjs-highlight-selection"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-pdfjs-undo",
          "label": "Undo",
          "ids": [
            "context-pdfjs-undo"
          ],
          "icon": "u-turn-to-left"
        },
        {
          "key": "hide.context-pdfjs-redo",
          "label": "Redo",
          "ids": [
            "context-pdfjs-redo"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.context-pdfjs-cut",
          "label": "Cut",
          "ids": [
            "context-pdfjs-cut"
          ],
          "icon": "edit-cut"
        },
        {
          "key": "hide.context-pdfjs-copy",
          "label": "Copy",
          "ids": [
            "context-pdfjs-copy"
          ],
          "icon": "edit-copy"
        },
        {
          "key": "hide.context-pdfjs-paste",
          "label": "Paste",
          "ids": [
            "context-pdfjs-paste"
          ],
          "icon": "edit-paste"
        },
        {
          "key": "hide.context-pdfjs-delete",
          "label": "Delete",
          "ids": [
            "context-pdfjs-delete"
          ],
          "icon": "trash"
        },
        {
          "key": "hide.context-pdfjs-select-all",
          "label": "Select all",
          "ids": [
            "context-pdfjs-select-all"
          ],
          "icon": "check"
        },
        {
          "key": "hide.context-pdfjs-copy-page",
          "label": "Copy page",
          "ids": [
            "context-pdfjs-copy-page"
          ],
          "icon": "edit-copy"
        },
        {
          "key": "hide.context-pdfjs-cut-page",
          "label": "Cut page",
          "ids": [
            "context-pdfjs-cut-page"
          ],
          "icon": "edit-cut"
        },
        {
          "key": "hide.context-pdfjs-delete-page",
          "label": "Delete page",
          "ids": [
            "context-pdfjs-delete-page"
          ],
          "icon": "trash"
        },
        {
          "key": "hide.context-pdfjs-save-page",
          "label": "Save page",
          "ids": [
            "context-pdfjs-save-page"
          ],
          "icon": "save"
        }
      ]
    },
    {
      "menu": "toolbar-context-menu",
      "name": "Toolbar · layout",
      "items": [
        {
          "key": "hide.zen-context-menu-compact-mode",
          "label": "Compact mode",
          "ids": [
            "zen-context-menu-compact-mode"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.toolbar-context-customize",
          "label": "Customize toolbar",
          "ids": [
            "toolbar-context-customize"
          ],
          "icon": "sliders"
        },
        {
          "key": "hide.toolbar-context-customize-sidebar",
          "label": "Customize sidebar",
          "ids": [
            "toolbar-context-customize-sidebar"
          ],
          "icon": "sliders"
        },
        {
          "key": "hide.toolbar-context-toggle-vertical-tabs",
          "label": "Toggle vertical tabs",
          "ids": [
            "toolbar-context-toggle-vertical-tabs"
          ],
          "icon": "tab"
        },
        {
          "key": "hide.toolbar-context-move-to-panel",
          "label": "Move to overflow menu",
          "ids": [
            "toolbar-context-move-to-panel"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.toolbar-context-remove-from-toolbar",
          "label": "Remove from toolbar",
          "ids": [
            "toolbar-context-remove-from-toolbar"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.toolbar-context-pin-to-toolbar",
          "label": "Pin to toolbar",
          "ids": [
            "toolbar-context-pin-to-toolbar"
          ],
          "icon": "pin"
        },
        {
          "key": "hide.toolbar-context-autohide-downloads-button",
          "label": "Auto-hide downloads button",
          "ids": [
            "toolbar-context-autohide-downloads-button"
          ],
          "icon": "downloads"
        },
        {
          "key": "hide.toolbar-context-always-open-downloads-panel",
          "label": "Always open downloads panel",
          "ids": [
            "toolbar-context-always-open-downloads-panel"
          ],
          "icon": "downloads"
        },
        {
          "key": "hide.toolbar-context-always-show-extensions-button",
          "label": "Always show extensions button",
          "ids": [
            "toolbar-context-always-show-extensions-button"
          ],
          "icon": "extension"
        },
        {
          "key": "hide.toolbar-context-full-screen-autohide",
          "label": "Auto-hide toolbars",
          "ids": [
            "toolbar-context-full-screen-autohide"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.toolbar-context-full-screen-exit",
          "label": "Exit full screen",
          "ids": [
            "toolbar-context-full-screen-exit"
          ],
          "icon": "fullscreen"
        }
      ]
    },
    {
      "menu": "toolbar-context-menu",
      "name": "Toolbar · tabs and extensions",
      "items": [
        {
          "key": "hide.toolbar-context-openANewTab",
          "label": "New tab",
          "ids": [
            "toolbar-context-openANewTab"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.toolbar-context-reloadSelectedTab",
          "label": "Reload",
          "ids": [
            "toolbar-context-reloadSelectedTab",
            "toolbar-context-reloadSelectedTabs"
          ],
          "icon": "reload"
        },
        {
          "key": "hide.toolbar-context-bookmarkSelectedTab",
          "label": "Bookmark",
          "ids": [
            "toolbar-context-bookmarkSelectedTab",
            "toolbar-context-bookmarkSelectedTabs"
          ],
          "icon": "bookmark"
        },
        {
          "key": "hide.toolbar-context-selectAllTabs",
          "label": "Select all tabs",
          "ids": [
            "toolbar-context-selectAllTabs"
          ],
          "icon": "tab"
        },
        {
          "key": "hide.toolbar-context-undoCloseTab",
          "label": "Reopen closed tab",
          "ids": [
            "toolbar-context-undoCloseTab"
          ],
          "icon": "close"
        },
        {
          "key": "hide.toolbar-context-manage-extension",
          "label": "Manage extension",
          "ids": [
            "toolbar-context-manage-extension"
          ],
          "icon": "extension"
        },
        {
          "key": "hide.toolbar-context-remove-extension",
          "label": "Remove extension",
          "ids": [
            "toolbar-context-remove-extension"
          ],
          "icon": "extension"
        },
        {
          "key": "hide.toolbar-context-report-extension",
          "label": "Report extension",
          "ids": [
            "toolbar-context-report-extension"
          ],
          "icon": "extension"
        }
      ]
    },
    {
      "menu": "placesContext",
      "name": "Bookmarks and history · open",
      "items": [
        {
          "key": "hide.placesContext_open",
          "label": "Open",
          "ids": [
            "placesContext_open"
          ],
          "icon": "open"
        },
        {
          "key": "hide.placesContext_open-newtab",
          "label": "Open in new tab",
          "ids": [
            "placesContext_open:newtab"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.placesContext_open-newcontainertab",
          "label": "Open in container",
          "ids": [
            "placesContext_open:newcontainertab"
          ],
          "icon": "container-tab"
        },
        {
          "key": "hide.placesContext_open-newwindow",
          "label": "Open in new window",
          "ids": [
            "placesContext_open:newwindow"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.placesContext_open-newprivatewindow",
          "label": "Open in private window",
          "ids": [
            "placesContext_open:newprivatewindow"
          ],
          "icon": "private-window"
        },
        {
          "key": "hide.placesContext_openBookmarkContainer-tabs",
          "label": "Open all in tabs",
          "ids": [
            "placesContext_openBookmarkContainer:tabs",
            "placesContext_openBookmarkLinks:tabs",
            "placesContext_openContainer:tabs",
            "placesContext_openLinks:tabs"
          ],
          "icon": "tab"
        },
        {
          "key": "hide.placesContext_showInFolder",
          "label": "Show in folder",
          "ids": [
            "placesContext_showInFolder"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.placesContext_showAllBookmarks",
          "label": "Show all bookmarks",
          "ids": [
            "placesContext_showAllBookmarks"
          ],
          "icon": "bookmark"
        }
      ]
    },
    {
      "menu": "placesContext",
      "name": "Bookmarks and history · organize",
      "items": [
        {
          "key": "hide.placesContext_new-bookmark",
          "label": "Add bookmark",
          "ids": [
            "placesContext_new:bookmark"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.placesContext_new-folder",
          "label": "Add folder",
          "ids": [
            "placesContext_new:folder"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.placesContext_new-separator",
          "label": "Add separator command",
          "ids": [
            "placesContext_new:separator"
          ],
          "icon": "plus"
        },
        {
          "key": "hide.placesContext_createBookmark",
          "label": "Bookmark page",
          "ids": [
            "placesContext_createBookmark"
          ],
          "icon": "bookmark"
        },
        {
          "key": "hide.placesContext_show_bookmark-info",
          "label": "Edit properties",
          "ids": [
            "placesContext_show_bookmark:info",
            "placesContext_show:info",
            "placesContext_show_folder:info"
          ],
          "icon": "edit-theme"
        },
        {
          "key": "hide.placesContext_sortBy-name",
          "label": "Sort by name",
          "ids": [
            "placesContext_sortBy:name"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.placesContext_cut",
          "label": "Cut",
          "ids": [
            "placesContext_cut"
          ],
          "icon": "edit-cut"
        },
        {
          "key": "hide.placesContext_copy",
          "label": "Copy",
          "ids": [
            "placesContext_copy"
          ],
          "icon": "edit-copy"
        },
        {
          "key": "hide.placesContext_paste",
          "label": "Paste",
          "ids": [
            "placesContext_paste"
          ],
          "icon": "edit-paste"
        },
        {
          "key": "hide.placesContext_deleteBookmark",
          "label": "Delete bookmark",
          "ids": [
            "placesContext_deleteBookmark"
          ],
          "icon": "bookmark"
        },
        {
          "key": "hide.placesContext_deleteFolder",
          "label": "Delete folder",
          "ids": [
            "placesContext_deleteFolder"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.placesContext_delete",
          "label": "Delete item",
          "ids": [
            "placesContext_delete"
          ],
          "icon": "trash"
        },
        {
          "key": "hide.placesContext_delete_history",
          "label": "Delete history entry",
          "ids": [
            "placesContext_delete_history"
          ],
          "icon": "trash"
        },
        {
          "key": "hide.placesContext_deleteHost",
          "label": "Forget about this site",
          "ids": [
            "placesContext_deleteHost"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.placesContext_removeTag",
          "label": "Remove tag",
          "ids": [
            "placesContext_removeTag"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.contentsharing_sharefolder",
          "label": "Share folder",
          "ids": [
            "contentsharing_sharefolder"
          ],
          "icon": "folder"
        }
      ]
    },
    {
      "menu": "downloadsContextMenu",
      "name": "Downloads",
      "items": [
        {
          "key": "hide.downloads-cmd-pause",
          "label": "Pause",
          "ids": [
            "downloads-cmd-pause"
          ],
          "icon": "media-pause"
        },
        {
          "key": "hide.downloads-cmd-resume",
          "label": "Resume",
          "ids": [
            "downloads-cmd-resume"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.downloads-cmd-unblock",
          "label": "Unblock",
          "ids": [
            "downloads-cmd-unblock"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.downloads-cmd-use-system-default",
          "label": "Open with default app",
          "ids": [
            "downloads-cmd-use-system-default"
          ],
          "icon": "open"
        },
        {
          "key": "hide.downloads-cmd-always-use-system-default",
          "label": "Always use default app",
          "ids": [
            "downloads-cmd-always-use-system-default"
          ],
          "icon": "menu"
        },
        {
          "key": "hide.downloads-cmd-always-open-similar-files",
          "label": "Always open similar files",
          "ids": [
            "downloads-cmd-always-open-similar-files"
          ],
          "icon": "open"
        },
        {
          "key": "hide.downloads-cmd-show-menuitem-2",
          "label": "Show in folder",
          "ids": [
            "downloads-cmd-show-menuitem-2"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.downloads-cmd-go-to-download-page",
          "label": "Go to download page",
          "ids": [
            "downloads-cmd-go-to-download-page"
          ],
          "icon": "downloads"
        },
        {
          "key": "hide.downloads-cmd-copy-download-link",
          "label": "Copy download link",
          "ids": [
            "downloads-cmd-copy-download-link"
          ],
          "icon": "link"
        },
        {
          "key": "hide.downloads-cmd-delete-file",
          "label": "Delete file",
          "ids": [
            "downloads-cmd-delete-file"
          ],
          "icon": "trash"
        },
        {
          "key": "hide.downloads-cmd-remove-from-history",
          "label": "Remove from history",
          "ids": [
            "downloads-cmd-remove-from-history"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.downloads-cmd-clear-list",
          "label": "Clear list",
          "ids": [
            "downloads-cmd-clear-list"
          ],
          "icon": "trash"
        },
        {
          "key": "hide.downloads-cmd-clear-downloads",
          "label": "Clear downloads",
          "ids": [
            "downloads-cmd-clear-downloads"
          ],
          "icon": "trash"
        }
      ]
    },
    {
      "menu": "unified-extensions-context-menu",
      "name": "Extensions",
      "items": [
        {
          "key": "hide.unified-extensions-context-menu-pin-to-toolbar",
          "label": "Pin to toolbar",
          "ids": [
            "unified-extensions-context-menu-pin-to-toolbar"
          ],
          "icon": "pin"
        },
        {
          "key": "hide.unified-extensions-context-menu-move-widget-up",
          "label": "Move up",
          "ids": [
            "unified-extensions-context-menu-move-widget-up"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.unified-extensions-context-menu-move-widget-down",
          "label": "Move down",
          "ids": [
            "unified-extensions-context-menu-move-widget-down"
          ],
          "icon": "move-cursor"
        },
        {
          "key": "hide.unified-extensions-context-menu-manage-extension",
          "label": "Manage extension",
          "ids": [
            "unified-extensions-context-menu-manage-extension"
          ],
          "icon": "extension"
        },
        {
          "key": "hide.unified-extensions-context-menu-remove-extension",
          "label": "Remove extension",
          "ids": [
            "unified-extensions-context-menu-remove-extension"
          ],
          "icon": "extension"
        },
        {
          "key": "hide.unified-extensions-context-menu-report-extension",
          "label": "Report extension",
          "ids": [
            "unified-extensions-context-menu-report-extension"
          ],
          "icon": "extension"
        }
      ]
    }
  ]
};
  const prefs = Services.prefs.getBranch('zenmenustudio.');
  const flag = (name, fallback=false) => prefs.getBoolPref(name,fallback);
  const html = tag => document.createElementNS('http://www.w3.org/1999/xhtml',tag);
  const sheet=html('style');
  document.documentElement.append(sheet);
  const items=groups.flatMap(g=>g.items.map(i=>({...i,menu:g.menu,group:g.name})));
  const fixed=new Set(['context-back','context-forward','context-reload','context-stop','context-bookmarkpage','context_zen-replace-pinned-url-with-current','context_zen-edit-pinned-url']);
  const byId=new Map(items.flatMap(i=>i.ids.map(id=>[id,i])));
  const roots=Object.keys(menus);
  const selectors=id=>'#'+CSS.escape(id);
  const active=new Map();
  // Use Zen's existing image slots so menu labels, shortcuts, arrows and
  // pointer targets keep their native behavior. No mutation of menu nodes.
  const iconSheet=html('style');
  document.documentElement.append(iconSheet);
  let iconRules='';
  function buildIconRules(){
    const groups=new Map();
    for(const item of items){
      if(!/^[a-z0-9-]+$/.test(item.icon))continue;
      if(!groups.has(item.icon))groups.set(item.icon,[]);
      for(const id of item.ids){
        groups.get(item.icon).push(selectors(item.menu)+' '+selectors(id));
      }
    }
    const rules=[];
    for(const [name,targets] of groups){
      // Keep native state indicators and the horizontal page navigation strip.
      rules.push(`:is(menu,menuitem):is(${targets.join(',')}):not([type="checkbox"],[type="radio"],[checked],menugroup > *)
        > .menu-icon {
          display:block !important;
          visibility:inherit !important;
          content:url("chrome://browser/skin/zen-icons/${name}.svg") !important;
          -moz-context-properties:fill,fill-opacity,stroke,stroke-opacity;
          fill:currentColor !important;
          stroke:currentColor;
          fill-opacity:1;
          width:16px !important;
          height:16px !important;
          flex:none;
          margin-block:0 !important;
          margin-inline-end:8px !important;
        }`);
    }
    return rules.join('\n');
  }
  function refreshIcons(){
    const show=flag('enabled',true)&&flag('icons');
    if(show&&!iconRules)iconRules=buildIconRules();
    if(iconSheet.textContent!==(show?iconRules:''))iconSheet.textContent=show?iconRules:'';
  }


  function refresh(){
    refreshIcons();
    const rules=[];
    if(flag('enabled',true)){
      for(const item of items)if(flag(item.key))
        for(const id of item.ids)rules.push(selectors(item.menu)+' '+selectors(id));
      for(const id of roots)if(flag('lines')||flag('lines.'+id))
        rules.push(selectors(id)+' menuseparator');
      rules.push('[data-ms-trim]');
    }
    sheet.textContent=rules.length?rules.join(',\n')+'{display:none!important}':'';
  }
  function saved(id){
    try{
      const list=JSON.parse(prefs.getStringPref('order.'+id,'[]'));
      if(Array.isArray(list))return [...new Set(list.filter(k=>typeof k==='string'))];
    }catch{}
    return [];
  }
  function ranked(list,order,key){
    const rank=new Map(order.map((x,i)=>[x,i]));
    return list.slice().sort((a,b)=>(rank.get(key(a))??Infinity)-(rank.get(key(b))??Infinity));
  }
  // Keep unrecognized commands and native separators in their own slots.
  function arrange(root,order){
    const nodes=Array.from(root.children).filter(n=>byId.get(n.id)?.menu===root.id);
    const sorted=ranked(nodes,order,n=>byId.get(n.id).key);
    const slots=[];
    nodes.forEach((node,i)=>{
      if(node===sorted[i])return;
      const anchor=document.createComment('menu-studio');
      root.insertBefore(anchor,node);
      slots.push({anchor,node,next:sorted[i]});
    });
    for(const s of slots)root.insertBefore(s.next,s.anchor);
    return slots;
  }
  const visible=n=>!n.hidden&&!n.collapsed&&getComputedStyle(n).display!=='none'&&
    !['hidden','collapse'].includes(getComputedStyle(n).visibility);
  function trim(root,state){
    for(const n of state.trimmed)n.removeAttribute('data-ms-trim');
    state.trimmed=[];
    const hide=n=>{n.setAttribute('data-ms-trim','');state.trimmed.push(n)};
    let seen=false,pending=null;
    for(const n of root.children){
      if(!visible(n))continue;
      if(n.localName==='menuseparator'){
        if(!seen||pending)hide(n);
        else pending=n;
      }else if(['menu','menuitem','menugroup','hbox','vbox','toolbarbutton'].includes(n.localName)){
        if(n.localName==='menugroup'&&![...n.children].some(visible)){hide(n);continue}
        seen=true;pending=null;
      }
    }
    if(pending)hide(pending);
  }
  function restore(root){
    const state=active.get(root);
    if(!state)return;
    active.delete(root);
    for(const n of state.trimmed)n.removeAttribute('data-ms-trim');
    for(const {anchor,node} of state.slots){
      if(anchor.parentNode===root&&node.parentNode===root)root.insertBefore(node,anchor);
      anchor.remove();
    }
  }
  function popup(e){
    const root=e.target;
    if(!roots.includes(root.id)||root.localName!=='menupopup')return;
    if(e.type==='popuphidden')return restore(root);
    if(!flag('enabled',true))return;
    if(e.type==='popupshowing'){
      restore(root);
      const state={slots:[],trimmed:[]};
      active.set(root,state);
      const order=flag('sort',true)?saved(root.id):[];
      if(order.length)state.slots=arrange(root,order);
    }
    if(active.has(root)&&flag('clean',true))trim(root,active.get(root));
  }
  let panel=null;
  function close(){
    if(!panel)return;
    const {host,previous}=panel;panel=null;host.remove();
    if(previous?.isConnected)previous.focus();
  }
  function open(){
    if(panel)return;
    const host=html('div');
    host.id='zen-menu-studio-panel';
    host.style.cssText='position:fixed;inset:0;display:grid;place-items:center;background:#0c0e194f;z-index:2147483647;-moz-window-dragging:no-drag';
    const shadow=host.attachShadow({mode:'open'});
    panel={host,previous:document.activeElement};
    host.setAttribute('popover','manual');
    host.style.cssText+=';margin:0;border:none;padding:0;width:auto;height:auto;max-width:none;max-height:none;overflow:visible;';
    document.documentElement.append(host);
    host.showPopover?.();
    function add(parent,tag,txt='',cls=''){
      const node=html(tag);node.textContent=txt;node.className=cls;parent.append(node);return node;
    }
    add(shadow,'style',`
*{box-sizing:border-box}
:host{--accent:var(--zen-primary-color,AccentColor);--base:#fff;--ink:#24232b;--muted:#696775;--line:#20193621;--hover:#2018300b;--tint:color-mix(in srgb,var(--accent) 13%,var(--base));--strong:color-mix(in srgb,var(--accent) 80%,#151323);--soft:color-mix(in srgb,var(--accent) 5%,var(--base));color:var(--ink);font:14px "Segoe UI",system-ui,sans-serif;color-scheme:light dark}

@media (prefers-color-scheme:dark){:host{--base:#202026;--ink:#f3f2f8;--muted:#b7b4c2;--line:#fff2;--hover:#ffffff0d;--strong:color-mix(in srgb,var(--accent) 48%,white);--tint:color-mix(in srgb,var(--accent) 25%,var(--base));color-scheme:dark}
}

button,input{font:inherit;color:inherit;accent-color:var(--accent)}
button{cursor:pointer;border:0;background:none;border-radius:8px;display:flex;align-items:center;gap:8px;padding:7px 10px;white-space:nowrap}
button:hover,.row:hover{background:var(--hover)}
:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
i{display:inline-block;width:17px;height:17px;background:center/contain no-repeat;-moz-context-properties:fill,fill-opacity,stroke,stroke-opacity;fill:currentColor;stroke:currentColor;flex:none}

.demo,header,footer,.title,.row,label,.search,.rail button,.actions,.brand{display:flex;align-items:center}
.space{flex:1}

main{width:min(1136px,calc(100vw - 32px));height:min(866px,calc(100dvh - 32px));display:grid;grid-template-columns:210px 1fr;grid-template-rows:62px minmax(0,1fr) 52px;background:var(--base);border-radius:20px;overflow:hidden;box-shadow:0 22px 65px #241a4624,0 2px 5px #241a4614;border:1px solid var(--line)}

header{grid-column:1/-1;padding:0 19px;gap:12px;border-bottom:1px solid var(--line)}
.brand{gap:10px;font-weight:650;font-size:18px;letter-spacing:-.5px}
.logo{background:var(--tint);color:var(--legible,var(--strong));border-radius:10px;display:grid;place-items:center;width:32px;height:32px}
.logo i{width:20px;height:20px}

.search{gap:8px;background:var(--hover);padding:7px 10px;border-radius:9px;color:var(--muted);width:clamp(140px,24vw,270px);border:1px solid var(--line)}
.search input{background:none;border:none;outline:none;width:100%;min-width:0;color:var(--ink)}
.search:focus-within{border-color:var(--accent)}
.primary{background:var(--accent);color:var(--button-ink,white);font-weight:600;padding:8px 16px}
.primary:hover{background:var(--accent);filter:brightness(.93)}

.rail{grid-row:2/4;background:var(--soft);border-right:1px solid var(--line);padding:8px 10px;overflow:auto}
.rail button{width:100%;gap:10px;text-align:left;margin:2px 0;padding:9px 10px;font-size:13.5px}
.rail button.selected{background:var(--tint);color:var(--legible,var(--strong));font-weight:600}
.rail small{margin-left:auto;opacity:.78;font-variant-numeric:tabular-nums}
.rail h4{margin:19px 10px 8px;font-size:10.5px;text-transform:uppercase;letter-spacing:1.2px;color:var(--muted)}

section{min-width:0;display:flex;flex-direction:column}
.title{gap:10px;padding:16px 22px 8px}
h1{font-size:21px;letter-spacing:-.55px;margin:0;font-weight:650}
.title span,footer,.actions button{font-size:12.5px}
.title span,.actions button{color:var(--muted)}
.actions button i{width:14px;height:14px}
.actions{margin-left:auto}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;gap:0 24px;overflow:auto;padding:0 21px 8px;scrollbar-width:thin;scrollbar-color:var(--line) transparent}

h3{font-size:12px;font-weight:650;color:var(--legible,var(--strong));display:flex;align-items:center;gap:10px;margin:8px 3px 4px}
h3:after{content:'';height:1px;flex:1;background:var(--line)}
.row{height:26px;border-radius:6px;padding:0 6px;gap:9px;font-size:13.5px}
.row label{gap:10px;cursor:pointer;height:100%;flex:1;min-width:0}
.row label span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row i{width:16px;height:16px;opacity:.88}
.grip{width:10px;height:15px;background:radial-gradient(circle,var(--muted) 1px,transparent 1.2px) 0 0/5px 5px;opacity:.37;cursor:grab;flex:none}
.grip:hover{opacity:1}
.row.off label span,.row.off i{opacity:.42}
.row.over{box-shadow:inset 0 2px var(--accent)}
input[type=checkbox]{width:15px;height:15px;cursor:pointer;margin:0 0 0 auto;flex:none}
.row:focus-within{background:var(--hover)}

footer{border-top:1px solid var(--line);padding:0 23px;gap:18px;flex-wrap:wrap}
footer label{gap:7px;cursor:pointer}
footer small{color:var(--muted);font-size:12px}
.empty{color:var(--muted);padding:15px 0}

.preview{border-radius:15px;background:var(--base);color:var(--ink);border:1px solid var(--line);box-shadow:0 18px 65px #0003;padding:10px;max-height:80vh;width:min(360px,92vw);scrollbar-width:thin}
.preview::backdrop{background:#12101c55}
.preview header{padding:0 4px 8px;font-weight:600;position:sticky;top:-10px;background:var(--base);z-index:1}
.preview div div{display:flex;align-items:center;gap:12px;padding:5px 9px;font-size:13.5px}
hr{height:1px;background:var(--line);border:0;margin:4px 5px}

@media(max-width:960px){main{grid-template-columns:170px 1fr}
.rail button{font-size:12px;gap:6px}
.grid{padding-inline:12px;gap:12px}
.row{gap:5px;font-size:12.5px}
.row label{gap:6px}
footer small,.rail small{display:none}
.title{padding-inline:14px}
}

@media(max-width:760px){main{grid-template-columns:1fr;grid-template-rows:auto auto minmax(0,1fr) auto}
.rail{grid-row:2;display:flex;padding:4px}
.rail h4,.brand span,.title span,.demo b{display:none}
.rail button{width:auto}
.grid{grid-template-columns:1fr}
.title{padding-block:8px}
header,footer{padding:10px;gap:6px}
footer{gap:12px}
.demo{font-size:12px}
.search{flex:1}
.title h1{font-size:16px}
.actions button{padding:6px}
.actions i{display:none}
.row{font-size:14px;height:33px}
.primary{padding:7px 10px}
}


.overlay{position:fixed;inset:0;background:#10102066;display:grid;place-items:center}.overlay[hidden]{display:none}.preview{overflow:auto}.preview .sample div{display:flex;align-items:center;gap:10px}.preview .sample p{font-size:12px;margin:6px}.rail button{min-width:0}.grid>div{min-width:0}header,footer{line-height:normal}main{color:var(--ink);font:14px "Segoe UI",system-ui,sans-serif;text-align:left} .grid h3{line-height:16px} .row label{height:100%} .row input{appearance:auto} @media(max-width:850px){footer{gap:6px;font-size:11px}} @media(max-width:760px){footer{height:auto;gap:12px}}`);
    const el=(p,t,c='',txt='')=>add(p,t,txt,c);
    add(shadow,'style',`
      @media(min-width:761px) and (max-height:850px){
        main{grid-template-rows:52px minmax(0,1fr) 42px}
        .title{padding-block:8px 3px}
        .row{height:clamp(22px,calc((100dvh - 268px) / 22),26px);font-size:13px}
        .grid h3{margin:5px 3px 2px}
        .row i{height:15px;width:15px}
      }
    `);
    add(shadow,'style',`
      .grid{padding-top:6px}
      .row.divider{margin-top:6px;position:relative}
      .row.divider::before{content:'';position:absolute;left:4px;right:4px;top:-4px;border-top:1px solid var(--line)}
      .position{font-size:11px;width:19px;text-align:right;color:var(--muted);font-variant-numeric:tabular-nums;flex:none}
      @media(max-height:800px){.row.divider{margin-top:5px}}
    `);
    add(shadow,'style',`
      @media(min-width:761px) and (max-width:980px){
        footer{padding:4px 10px;gap:5px 12px;font-size:11.5px}
        footer .space{display:none}
        main{grid-template-rows:52px minmax(0,1fr) minmax(50px,auto)}
      }
    `);
    const icon=(p,name)=>{
      const i=el(p,'i');
      i.style.backgroundImage='url("chrome://browser/skin/zen-icons/'+name+'.svg")';
      i.setAttribute('aria-hidden','true');
      p.prepend(i);
    };
    const button=(p,label,fn,image,cls='')=>{
      const b=el(p,'button',cls,label);
      b.onclick=fn;
      if(image)icon(b,image);
      return b;
    };
    const check=(parent,text,key,def=false)=>{
      const l=el(parent,'label','',text),b=el(l,'input');
      l.prepend(b);b.type='checkbox';b.checked=flag(key,def);
      b.onchange=()=>prefs.setBoolPref(key,b.checked);
      return b;
    };

    // Keep controls legible with both pale and dark workspace palettes.
    const probe=add(shadow,'span');
    probe.style.color='var(--accent)';
    const rgb=getComputedStyle(probe).color.match(/[0-9.]+/g)?.slice(0,3).map(Number);
    probe.remove();
    if(rgb?.length===3){
      const [r,g,b]=rgb.map(v=>v<=10?v/3294.6:((v/255+.055)/1.055)**2.4);
      const light=.2126*r+.7152*g+.0722*b>.18;
      host.style.setProperty('--button-ink',light?'#141419':'white');
      if(light&&!matchMedia('(prefers-color-scheme:dark)').matches)
        host.style.setProperty('--legible','color-mix(in srgb,var(--accent) 48%,#16141e)');
    }
    const main=el(shadow,'main');
    main.setAttribute('role','dialog');main.setAttribute('aria-label','Menu Studio');
    const header=el(main,'header'),brand=el(header,'div','brand');
    icon(el(brand,'div','logo'),'sliders');
    el(brand,'span','','Menu Studio');
    el(header,'div','space');
    const search=el(header,'label','search');icon(search,'search-glass');
    const find=el(search,'input');find.type='search';find.setAttribute('aria-label','Find an action');
    button(header,'Preview menu',preview,null,'primary');
    const exit=button(header,'',close,'close');exit.setAttribute('aria-label','Close Menu Studio');exit.title='Close (Esc)';
    const rail=el(main,'nav','rail'),section=el(main,'section'),title=el(section,'div','title');
    const heading=el(title,'h1'),count=el(title,'span'),actions=el(title,'div','actions');
    button(actions,'Reset order',()=>{prefs.clearUserPref('order.'+id);load()},'history');
    button(actions,'Show all',()=>{
      for(const a of data)if(flag(a.key))prefs.setBoolPref(a.key,false);
      render();
    },'check');
    const grid=el(section,'div','grid');
    const footer=el(main,'footer');
    const all=check(footer,'Hide all separators','lines');
    const here=check(footer,'Hide in this menu','lines.'+roots[0]);
    here.onchange=()=>prefs.setBoolPref('lines.'+id,here.checked);
    all.addEventListener('change',()=>here.disabled=all.checked);
    el(footer,'div','space');
    const iconToggle=check(footer,'Menu icons','icons');
    iconToggle.parentElement.title='Use Studio icons in Zen context menus';
    const custom=check(footer,'Custom order','sort',true);
    const enabledBox=check(footer,'Enabled','enabled',true);
    for(const b of [custom,enabledBox])b.addEventListener('change',()=>{readLayout();render()});
    const overlay=el(shadow,'div','overlay');
    overlay.hidden=true;
    const dialog=el(overlay,'div','preview');
    dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label','Menu preview');
    const ph=el(dialog,'header','','Menu preview');el(ph,'div','space');
    const back=button(ph,'Back',()=>panel.dismiss(),'back');
    const sample=el(dialog,'div','sample');
    panel.dismiss=()=>{
      if(overlay.hidden)return false;
      overlay.hidden=true;main.inert=false;find.focus();return true;
    };
    overlay.onclick=e=>{if(e.target===overlay)panel.dismiss()};
    host.addEventListener('click',e=>{if(e.composedPath()[0]===host)close()});
    const names=['Tabs','Web content','Folders','Workspaces','Toolbar','Bookmarks','Downloads','Extensions','Move tab','Close tabs'];
    const glyphs=['tab','network','folder','sidebars-right','sliders','bookmark','downloads','extension','move-cursor','close'];
    let id=roots[0],data=[],drag=null;
    const nav=roots.map((key,i)=>{
      if([0,4,8].includes(i))el(rail,'h4','',({0:'Browser',4:'Tools',8:'Tab submenus'})[i]);
      const b=button(rail,names[i],()=>{id=key;load()},glyphs[i]);
      b.title=menus[key];el(b,'small','',items.filter(a=>a.menu===key).length);
      return b;
    });
    const breaks=new Set();
    const canSort=()=>flag('enabled',true)&&flag('sort',true);

    // Read Zen's direct children once for both views. A single checkbox can
    // represent multiple native variants, such as Reload and Reload selected.
    function readLayout(){
      const root=document.getElementById(id);
      const children=Array.from(root?.children||[]);
      const slots=children.filter(n=>byId.get(n.id)?.menu===id);
      const order=canSort()?saved(id):[];
      const sorted=ranked(slots,order,n=>byId.get(n.id).key);
      const seen=new Set(),native=[];
      breaks.clear();
      let cursor=0,pending=false;
      for(const node of children){
        if(node.localName==='menuseparator')pending=true;
        if(byId.get(node.id)?.menu!==id)continue;
        const a=byId.get(sorted[cursor++].id);
        if(seen.has(a.key))continue;
        if(pending&&native.length)breaks.add(a.key);
        pending=false;
        seen.add(a.key);
        native.push(a);
      }
      // Preserve saved positions for commands that Zen creates on demand.
      const extra=items.filter(a=>a.menu===id&&!seen.has(a.key));
      if(extra.length&&native.length)breaks.add(extra[0].key);
      data=ranked([...native,...extra],order,a=>a.key);
    }
    function load(){
      nav.forEach((b,i)=>b.classList.toggle('selected',roots[i]===id));
      heading.textContent=names[roots.indexOf(id)];
      find.value='';find.placeholder='Find in '+heading.textContent;
      here.checked=flag('lines.'+id);here.disabled=all.checked;
      readLayout();render();grid.scrollTop=0;
    }
    function updateCount(){
      count.textContent=data.filter(a=>!flag(a.key)).length+' of '+data.length+' checked';
    }
    function preview(){
      sample.replaceChildren();
      const enabled=flag('enabled',true);
      const linesOff=enabled&&(all.checked||here.checked);
      let pending=false,shown=0;
      for(const a of data){
        if(breaks.has(a.key))pending=true;
        if(enabled&&flag(a.key))continue;
        if(shown&&pending&&!linesOff)el(sample,'hr');
        pending=false;shown++;
        icon(el(sample,'div','',a.label),a.icon);
      }
      if(!shown)el(sample,'div','','All actions hidden');
      el(sample,'p','empty','Zen shows only the actions available in the current context.');
      main.inert=true;overlay.hidden=false;dialog.scrollTop=0;back.focus();
    }

    const locked=a=>fixed.has(a.ids[0]);
    function move(a,target){
      if(!canSort()||!a||!target||a===target||locked(a)||locked(target)||find.value.trim())return;
      const movable=data.filter(n=>!locked(n));
      const dest=movable.indexOf(target),from=movable.indexOf(a);
      if(from<0||dest<0)return;
      movable.splice(dest,0,movable.splice(from,1)[0]);
      let i=0;
      data=data.map(n=>locked(n)?n:movable[i++]);
      prefs.setStringPref('order.'+id,JSON.stringify(data.map(n=>n.key)));
      readLayout();render();
      grid.querySelectorAll('input')[data.indexOf(a)]?.focus();
    }
    function render(){
      updateCount();drag=null;
      const q=find.value.trim().toLowerCase();
      const arr=data.filter(a=>(a.label+' '+a.group).toLowerCase().includes(q));
      const scroll=grid.scrollTop;grid.replaceChildren();
      if(!arr.length){el(grid,'div','empty','No matching actions');return}
      const cut=Math.ceil(arr.length/2);
      for(const part of [arr.slice(0,cut),arr.slice(cut)]){
        const col=el(grid,'div');col.style.minWidth='0';
        for(const a of part){
          const row=el(col,'div','row');
          if(!q&&breaks.has(a.key))row.classList.add('divider');
          row.draggable=canSort()&&!q&&!locked(a);
          row.title=a.label+(locked(a)?' (visibility only)':q?' (clear search to reorder)':!canSort()?' (enable custom order to move)':' - drag or press Alt + Up / Down');
          const num=el(row,'small','position',String(data.indexOf(a)+1));
          num.setAttribute('aria-hidden','true');
          const grip=el(row,'div','grip');
          if(!row.draggable)grip.style.visibility='hidden';
          const lab=el(row,'label');icon(lab,a.icon);el(lab,'span','',a.label);
          const box=el(lab,'input');box.type='checkbox';box.checked=!flag(a.key);
          row.classList.toggle('off',!box.checked);
          box.onchange=()=>{
            prefs.setBoolPref(a.key,!box.checked);
            row.classList.toggle('off',!box.checked);updateCount();
          };
          if(!row.draggable)continue;
          box.onkeydown=e=>{
            if(!e.altKey||!['ArrowUp','ArrowDown'].includes(e.key))return;
            e.preventDefault();e.stopPropagation();
            const movable=data.filter(n=>!locked(n));
            move(a,movable[movable.indexOf(a)+(e.key==='ArrowDown'?1:-1)]);
          };
          row.ondragstart=e=>{drag=a;e.dataTransfer.setData('application/x-menu-studio',a.key);e.dataTransfer.effectAllowed='move'};
          row.ondragover=e=>{if(drag){e.preventDefault();row.classList.add('over')}};
          row.ondragleave=()=>row.classList.remove('over');
          row.ondragend=()=>{drag=null;row.classList.remove('over')};
          row.ondrop=e=>{e.preventDefault();row.classList.remove('over');move(drag,a);drag=null};
        }
      }
      grid.scrollTop=scroll;
    }
    find.oninput=()=>{render();grid.scrollTop=0};
    load();find.focus();
  }

  function keydown(e){
    if(e.key==='Escape'&&panel){e.preventDefault();e.stopPropagation();if(!panel.dismiss?.())close();return}
    if(e.code==='KeyM'&&e.ctrlKey&&e.altKey&&e.shiftKey&&!e.repeat&&flag('shortcut',true)){
      e.preventDefault();e.stopPropagation();panel?close():open();
    }
  }
  const events=['popupshowing','popupshown','popuphidden'];
  for(const type of events)window.addEventListener(type,popup);
  window.addEventListener('keydown',keydown,true);
  prefs.addObserver('',refresh);refresh();
  function destroy(){
    close();for(const root of active.keys())restore(root);
    for(const type of events)window.removeEventListener(type,popup);
    window.removeEventListener('keydown',keydown,true);
    window.removeEventListener('unload',destroy);
    prefs.removeObserver('',refresh);sheet.remove();iconSheet.remove();delete window.MenuStudio;
  }
  window.MenuStudio={open,close,destroy};
  window.addEventListener('unload',destroy,{once:true});
})();

