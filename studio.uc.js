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
    "toolbar-context-menu": "Sidebar & Toolbar",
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
        },
        {
          "key": "hide.groupSelected",
          "label": "Group selected tabs",
          "ids": [
            "groupSelected"
          ],
          "icon": "folder"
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
          "icon": "palette"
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
          "key": "hide.shareParent",
          "label": "Share submenu",
          "ids": [
            "shareParent"
          ],
          "icon": "share"
        },
        {
          "key": "hide.context_shareSelectedTabs",
          "label": "Share selected tabs",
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
          "icon": "palette"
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
          "icon": "palette"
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
          "key": "hide.zen-context-menu-compact-mode-toggle",
          "label": "Enable compact mode",
          "ids": [
            "zen-context-menu-compact-mode-toggle"
          ],
          "icon": "arrows-collapse"
        },
        {
          "key": "hide.zen-context-menu-new-folder-toolbar",
          "label": "New folder",
          "ids": [
            "zen-context-menu-new-folder-toolbar"
          ],
          "icon": "folder"
        },
        {
          "key": "hide.zen-panel-ui-live-folder-create",
          "label": "Live folder",
          "ids": [
            "zen-panel-ui-live-folder-create"
          ],
          "icon": "bookmark-star-on-tray"
        },
        {
          "key": "hide.zenToolbarThemePicker",
          "label": "Change theme",
          "ids": [
            "zenToolbarThemePicker"
          ],
          "icon": "palette"
        },
        {
          "key": "hide.zen-toolbar-context-set-profile",
          "label": "Set profile",
          "ids": [
            "zen-toolbar-context-set-profile"
          ],
          "icon": "container-tab"
        },
        {
          "key": "hide.zen-toolbar-context-tabs-right",
          "label": "Tabs on the right",
          "ids": [
            "zen-toolbar-context-tabs-right"
          ],
          "icon": "sidebar-right"
        },
        {
          "key": "hide.zen-context-menu-compact-mode",
          "label": "Compact mode submenu",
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
        },
        {
          "key": "hide.toggle_toolbar-menubar",
          "label": "Menu bar",
          "ids": [
            "toggle_toolbar-menubar"
          ],
          "icon": "menu"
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
  const APP='appMenu-popup';
  const roots=Object.keys(menus);
  roots.splice(1,0,APP);menus[APP]='Application menu';
  const groupSelector=':is([label^="Group Selected Tab" i],[data-l10n-id*="group-selected-tab"],[id*="groupSelectedTab" i],[id*="group-selected-tab" i])';
  const selectors=id=>id==='groupSelected'?groupSelector:id==='shareParent'?'menu.share-tab-url-item':'#'+CSS.escape(id);
  const active=new Map();
  // The application panel is created lazily. Recheck after other menu listeners run.
  let launcher=null,disposed=false;
  function placeLauncher(){
    if(disposed)return;
    const settings=document.getElementById('appMenu-settings-button');
    if(!settings)return;
    if(!launcher){
      launcher=document.createXULElement('toolbarbutton');
      launcher.id='zen-menu-studio-launcher';
      launcher.className='subviewbutton';
      launcher.setAttribute('label','Menu Studio');
      launcher.setAttribute('tooltiptext','Menu Studio (Ctrl + Alt + Shift + M)');
      launcher.style.listStyleImage='url("chrome://browser/skin/zen-icons/sliders.svg")';
      launcher.addEventListener('command',()=>{
        window.PanelUI?.hide();
        window.requestAnimationFrame(()=>{if(!disposed)open()});
      });
    }
    if(settings.nextElementSibling!==launcher)settings.after(launcher);
  }
  // Zen builds this panel lazily. Keep the real toolbar buttons and their
  // command handlers in place. CSS order changes only the displayed sequence.
  const appSheet=html('style');
  document.documentElement.append(appSheet);
  const appDefaults=[
    ['appMenu-fxa-status2','Account','network'],['appMenu-fxa-separator'],
    ['appMenu-new-tab-button2','New Tab','tab'],
    ['appMenu-new-window-button2','New Window','window'],
    ['appMenu-new-zen-unsynced-window-button','New Blank Window','window'],
    ['appMenu-new-zen-little-window-button','New Little Window','popup'],
    ['appMenu-new-private-window-button2','New Private Window','private-window'],[],
    ['appMenu-history-button','History','history'],['appMenu-bookmarks-button','Bookmarks','bookmark'],
    ['appMenu-downloads-button','Downloads','downloads'],['appMenu-passwords-button','Passwords','passwords'],
    ['appMenu-extensions-themes-button','Extensions and Themes','extension'],[],
    ['appMenu-print-button2','Print','print'],['appMenu-save-file-button2','Save Page As','save'],
    ['appMenu-translate-button','Translate Page','translations'],['appMenu-find-button2','Find in Page','search-glass'],
    ['appMenu-zoom-controls','Zoom','search-glass'],[],
    ['appMenu-settings-button','Settings','settings'],['zen-menu-studio-launcher','Menu Studio','sliders'],
    ['appMenu-more-button2','More Tools','more'],['appMenu-help-button2','Help and Report','help'],[],
    ['appMenu-quit-button2','Exit','close']
  ];
  const appKnown=new Map(appDefaults.filter(a=>a.length===3).map(a=>[a[0],a]));
  appKnown.set('appMenu-tab-groups-button',['appMenu-tab-groups-button','Tab Groups','folder']);
  const appBody=()=>document.getElementById('appMenu-settings-button')?.parentElement;
  function appRows(body=appBody()){
    let anon=0,number=0;
    const rows=[];
    const children=body?[...body.children]:appDefaults.map(([id,label])=>({id,localName:label?'toolbarbutton':'toolbarseparator'}));
    for(const node of children){
      const id=node.id||'';
      if(node.localName==='toolbarseparator'){
        const key='sep.'+(id?'id.'+id:'anon.'+(++anon));
        if(!node.hidden)rows.push({node,key,divider:true,label:'Separator '+(++number),group:'Separators',ids:[]});
        continue;
      }
      if(node.hidden||node.collapsed||node.classList?.contains('panel-banner-item'))continue;
      const known=appKnown.get(id),combined=id==='appMenu-zoom-controls'||id==='appMenu-fxa-status2';
      if(!combined&&node.localName!=='toolbarbutton')continue;
      const label=combined?known[1]:(node.getAttribute?.('label')||known?.[1]||node.getAttribute?.('data-l10n-id')||id);
      if(!label)continue;
      // Never use account text or a dynamic command label as a preference name.
      const keyId=/^Zia Settings$/i.test(label)?'zia-settings':id;
      if(!/^[\w.:-]+$/.test(keyId))continue;
      rows.push({node,key:'hide.app.'+keyId,label,combined,icon:known?.[2]||'sliders',ids:[keyId],menu:APP,group:'Application menu'});
    }
    return rows;
  }
  const markedApp=new Set();
  function clearApp(){
    for(const node of markedApp)node.removeAttribute('data-ms-app');
    markedApp.clear();
  }
  function applyApp(){
    clearApp();
    const body=appBody();
    if(!body||!flag('enabled',true)){appSheet.textContent='';return}
    const order=flag('sort',true)?saved(APP):[];
    const rows=ranked(appRows(body),order,a=>a.key);
    const css=[],linesOff=flag('lines')||flag('lines.'+APP),clean=flag('clean',true);
    let seen=false,pending=null;
    const hide=sel=>css.push(sel+'{display:none!important}');
    rows.forEach((a,i)=>{
      a.node.setAttribute('data-ms-app',String(i));markedApp.add(a.node);
      const sel='#appMenu-popup [data-ms-app="'+i+'"]';
      if(order.length)css.push(sel+'{order:'+(i+1)+'!important}');
      if(a.divider){
        if(linesOff||flag(dividerPref(APP,a))||(clean&&(!seen||pending)))hide(sel);
        else pending=sel;
        return;
      }
      if(flag(a.key)){hide(sel);return}
      pending=null;seen=true;
      if(!a.combined&&flag('icons')&&prefs.getStringPref('glyph.'+a.key,'')){
        const name=glyph(a);
        if(availableIcons.has(name))css.push(sel+' > .toolbarbutton-icon{list-style-image:url("'+iconUrl(name)+'")!important;'+(name==='more'?'rotate:90deg!important;':'')+'}');
      }
    });
    if(clean&&pending)hide(pending);
    appSheet.textContent=css.join('\n');
  }
  const rowHeightKey=id=>id?'rowHeight.'+id:'rowHeight';
  function rowHeight(id){
    const value=prefs.getIntPref(rowHeightKey(id),0);
    return value>=20&&value<=48?value:0;
  }
  const effectiveHeight=id=>rowHeight(id)||rowHeight();
  function heightRules(){
    if(!flag('enabled',true))return '';
    const css=[];
    for(const id of roots){
      const h=effectiveHeight(id);
      if(!h)continue;
      const root=selectors(id);
      if(id===APP){
        css.push(root+' toolbarbutton[data-ms-app],'+root+' toolbaritem[data-ms-app]{box-sizing:border-box!important;min-height:'+h+'px!important;height:'+h+'px!important;max-height:none!important;padding-block:0!important;margin-block:0!important}');
      }else{
        css.push(root+'{--ms-item-height:'+h+'px!important}');
        css.push(root+' menupopup > :is(menu,menuitem),'+root+' > :is(menu,menuitem){box-sizing:border-box!important;min-height:var(--ms-item-height)!important;height:var(--ms-item-height)!important;max-height:none!important;padding-block:0!important;margin-block:0!important}');
      }
    }
    return css.join('\n');
  }
  function appPanel(e){
    if(e.target.id!=='appMenu-popup')return;
    placeLauncher();
    applyApp();
    window.queueMicrotask(()=>{if(!disposed){placeLauncher();applyApp()}});
  }
  window.addEventListener('popupshowing',appPanel);
  window.addEventListener('popupshown',appPanel);
  placeLauncher();

  // Scale alpha at antialiased edges, preserving the fill of Zen's original SVGs.
  const iconSize=()=>Math.min(24,Math.max(12,prefs.getIntPref('iconSize',16)));
  const iconWeight=()=>Math.min(3,Math.max(0,prefs.getIntPref('iconWeight',1)));
  function filterDefs(parent){
    const make=(tag,attrs,node)=>{
      const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [key,val] of Object.entries(attrs))n.setAttribute(key,val);
      node.append(n);return n;
    };
    const svg=make('svg',{width:0,height:0,style:'position:absolute;pointer-events:none','aria-hidden':true},parent);
    const defs=make('defs',{},svg);
    for(const [level,power] of [[0,2.6],[2,0.58],[3,0.32]]){
      const f=make('filter',{id:'ms-weight-'+level,'color-interpolation-filters':'sRGB'},defs);
      make('feGaussianBlur',{stdDeviation:level===3?0.45:0.3},f);
      const transfer=make('feComponentTransfer',{},f);
      make('feFuncA',{type:'gamma',amplitude:level===3?1.35:1.15,exponent:power,offset:level===3?-0.18:-0.08},transfer);
    }
    return svg;
  }
  const filters=filterDefs(document.documentElement);
  const weightFilter=(level=iconWeight())=>level===1?'none':'url("#ms-weight-'+level+'")';

  // Keep a bounded session history of explicit edits, including bulk actions.
  const iconSets={
  "Folders and tabs": [
    "folder",
    "tab",
    "duplicate-tab",
    "container-tab",
    "new-tab-image",
    "pin",
    "unpin",
    "bookmark",
    "bookmark-hollow",
    "bookmark-star-on-tray",
    "library",
    "essential-add",
    "essential-remove"
  ],
  "Navigation and windows": [
    "back",
    "forward",
    "arrow-up",
    "arrow-down",
    "arrow-left",
    "arrow-right",
    "arrow-up-right",
    "arrow-corner-down-right",
    "arrow-rotate-anticlockwise",
    "u-turn-to-left",
    "reload",
    "history",
    "home",
    "open",
    "link",
    "network",
    "search-glass",
    "search-page",
    "popup",
    "window",
    "private-window"
  ],
  "Layout and tools": [
    "menu",
    "sliders",
    "settings",
    "customize",
    "manage",
    "extension",
    "developer",
    "inspector",
    "console",
    "brackets-curly",
    "split",
    "split-layout",
    "sidebar",
    "sidebar-right",
    "sidebars-right",
    "expand-sidebar",
    "arrows-expand",
    "arrows-collapse",
    "fullscreen",
    "fullscreen-exit",
    "move-cursor",
    "drag-indicator"
  ],
  "Editing and sharing": [
    "edit-theme",
    "edit-copy",
    "edit-cut",
    "edit-paste",
    "edit-delete",
    "signature",
    "save",
    "downloads",
    "print",
    "screenshot",
    "camera",
    "share",
    "send-to-device",
    "mail",
    "translations",
    "palette",
    "paintbrush",
    "eyedropper",
    "trash"
  ],
  "Media and privacy": [
    "media-play",
    "media-pause",
    "media-next",
    "media-previous",
    "media-mute",
    "media-unmute",
    "video-fill",
    "microphone",
    "screen",
    "passwords",
    "security",
    "tracking-protection",
    "permissions",
    "cookies-fill"
  ],
  "Symbols": [
    "plus",
    "check",
    "close",
    "close-filled-round",
    "info",
    "help",
    "heart",
    "heart-circle-fill",
    "sparkles",
    "bolt",
    "lightbulb",
    "moon-stars",
    "face-sun",
    "dice",
    "dart-down",
    "wand-sparkle",
    "square-wand-sparkle",
    "boost",
    "hammer",
    "more"
  ],
  "Tabs and windows": [
    "browser-new-tab",
    "browser-closed-tabs",
    "browser-open-tabs",
    "browser-tabs",
    "browser-search-tabs",
    "browser-synced-tabs",
    "browser-taskbar-tabs-add-tab",
    "browser-taskbar-tabs-move-tab",
    "browser-tab-crashed",
    "browser-split-view-left-16",
    "browser-split-view-right-16",
    "browser-sidebar-collapsed",
    "browser-sidebar-expanded",
    "browser-sidebar-collapsed-right",
    "browser-sidebar-expanded-right",
    "browser-bookmarks-toolbar",
    "browser-topsites"
  ],
  "Browser tools": [
    "browser-sync",
    "browser-send-tab",
    "browser-sort",
    "browser-import",
    "browser-reader-mode",
    "browser-grid-sparkle",
    "browser-history-20",
    "browser-lightning-bolt",
    "browser-contrast",
    "browser-calendar-24",
    "browser-payment-methods-16",
    "browser-personal-info-16",
    "browser-device-desktop",
    "browser-device-phone",
    "browser-device-tablet",
    "browser-device-tv",
    "browser-device-vr",
    "browser-login",
    "browser-fingerprint",
    "browser-tracking-protection-active",
    "browser-tracking-protection-disabled",
    "browser-trust-icon-insecure",
    "browser-trust-icon-warning"
  ],
  "Page and text tools": [
    "global-find-in-page-24",
    "global-clipboard",
    "global-edit-outline",
    "global-highlighter-24",
    "global-comment-24",
    "global-highlights",
    "global-tab-notes",
    "global-open-in-new",
    "global-pdf",
    "global-page-portrait",
    "global-page-landscape",
    "global-presentation-mode-24",
    "global-color-picker-20",
    "global-swap-horizontal-20",
    "global-move-16",
    "global-performance",
    "global-local-host",
    "global-newsfeed",
    "global-users",
    "global-experiments",
    "global-plugin",
    "global-cursor-arrow"
  ],
  "Icon variants": [
    "global-eye",
    "global-eye-slash",
    "global-double-checkmark",
    "global-check-filled",
    "global-rating-star",
    "global-thumbs-up-20",
    "global-thumbs-down-20",
    "global-close-fill",
    "global-info-filled",
    "global-warning-fill-12",
    "global-security-warning",
    "global-security-broken",
    "global-undo",
    "global-arrow-counterclockwise-16",
    "global-plus-20",
    "global-minus",
    "global-sun",
    "global-moon",
    "global-link",
    "global-folder",
    "global-print",
    "global-settings",
    "global-heart",
    "global-reload"
  ]
};
  const extraIcons=new Map(Object.entries({
  "browser-new-tab": "chrome://browser/skin/new-tab.svg",
  "browser-closed-tabs": "chrome://browser/skin/closed-tabs.svg",
  "browser-open-tabs": "chrome://browser/skin/open-tabs.svg",
  "browser-tabs": "chrome://browser/skin/tabs.svg",
  "browser-search-tabs": "chrome://browser/skin/search-tabs.svg",
  "browser-synced-tabs": "chrome://browser/skin/synced-tabs.svg",
  "browser-taskbar-tabs-add-tab": "chrome://browser/skin/taskbar-tabs-add-tab.svg",
  "browser-taskbar-tabs-move-tab": "chrome://browser/skin/taskbar-tabs-move-tab.svg",
  "browser-tab-crashed": "chrome://browser/skin/tab-crashed.svg",
  "browser-split-view-left-16": "chrome://browser/skin/split-view-left-16.svg",
  "browser-split-view-right-16": "chrome://browser/skin/split-view-right-16.svg",
  "browser-sidebar-collapsed": "chrome://browser/skin/sidebar-collapsed.svg",
  "browser-sidebar-expanded": "chrome://browser/skin/sidebar-expanded.svg",
  "browser-sidebar-collapsed-right": "chrome://browser/skin/sidebar-collapsed-right.svg",
  "browser-sidebar-expanded-right": "chrome://browser/skin/sidebar-expanded-right.svg",
  "browser-bookmarks-toolbar": "chrome://browser/skin/bookmarks-toolbar.svg",
  "browser-topsites": "chrome://browser/skin/topsites.svg",
  "browser-sync": "chrome://browser/skin/sync.svg",
  "browser-send-tab": "chrome://browser/skin/send-tab.svg",
  "browser-sort": "chrome://browser/skin/sort.svg",
  "browser-import": "chrome://browser/skin/import.svg",
  "browser-reader-mode": "chrome://browser/skin/reader-mode.svg",
  "browser-grid-sparkle": "chrome://browser/skin/grid-sparkle.svg",
  "browser-history-20": "chrome://browser/skin/history-20.svg",
  "browser-lightning-bolt": "chrome://browser/skin/lightning-bolt.svg",
  "browser-contrast": "chrome://browser/skin/contrast.svg",
  "browser-calendar-24": "chrome://browser/skin/calendar-24.svg",
  "browser-payment-methods-16": "chrome://browser/skin/payment-methods-16.svg",
  "browser-personal-info-16": "chrome://browser/skin/personal-info-16.svg",
  "browser-device-desktop": "chrome://browser/skin/device-desktop.svg",
  "browser-device-phone": "chrome://browser/skin/device-phone.svg",
  "browser-device-tablet": "chrome://browser/skin/device-tablet.svg",
  "browser-device-tv": "chrome://browser/skin/device-tv.svg",
  "browser-device-vr": "chrome://browser/skin/device-vr.svg",
  "browser-login": "chrome://browser/skin/login.svg",
  "browser-fingerprint": "chrome://browser/skin/fingerprint.svg",
  "browser-tracking-protection-active": "chrome://browser/skin/tracking-protection-active.svg",
  "browser-tracking-protection-disabled": "chrome://browser/skin/tracking-protection-disabled.svg",
  "browser-trust-icon-insecure": "chrome://browser/skin/trust-icon-insecure.svg",
  "browser-trust-icon-warning": "chrome://browser/skin/trust-icon-warning.svg",
  "global-find-in-page-24": "chrome://global/skin/icons/find-in-page-24.svg",
  "global-clipboard": "chrome://global/skin/icons/clipboard.svg",
  "global-edit-outline": "chrome://global/skin/icons/edit-outline.svg",
  "global-highlighter-24": "chrome://global/skin/icons/highlighter-24.svg",
  "global-comment-24": "chrome://global/skin/icons/comment-24.svg",
  "global-highlights": "chrome://global/skin/icons/highlights.svg",
  "global-tab-notes": "chrome://global/skin/icons/tab-notes.svg",
  "global-open-in-new": "chrome://global/skin/icons/open-in-new.svg",
  "global-pdf": "chrome://global/skin/icons/pdf.svg",
  "global-page-portrait": "chrome://global/skin/icons/page-portrait.svg",
  "global-page-landscape": "chrome://global/skin/icons/page-landscape.svg",
  "global-presentation-mode-24": "chrome://global/skin/icons/presentation-mode-24.svg",
  "global-color-picker-20": "chrome://global/skin/icons/color-picker-20.svg",
  "global-swap-horizontal-20": "chrome://global/skin/icons/swap-horizontal-20.svg",
  "global-move-16": "chrome://global/skin/icons/move-16.svg",
  "global-performance": "chrome://global/skin/icons/performance.svg",
  "global-local-host": "chrome://global/skin/icons/local-host.svg",
  "global-newsfeed": "chrome://global/skin/icons/newsfeed.svg",
  "global-users": "chrome://global/skin/icons/users.svg",
  "global-experiments": "chrome://global/skin/icons/experiments.svg",
  "global-plugin": "chrome://global/skin/icons/plugin.svg",
  "global-cursor-arrow": "chrome://global/skin/icons/cursor-arrow.svg",
  "global-eye": "chrome://global/skin/icons/eye.svg",
  "global-eye-slash": "chrome://global/skin/icons/eye-slash.svg",
  "global-double-checkmark": "chrome://global/skin/icons/double-checkmark.svg",
  "global-check-filled": "chrome://global/skin/icons/check-filled.svg",
  "global-rating-star": "chrome://global/skin/icons/rating-star.svg",
  "global-thumbs-up-20": "chrome://global/skin/icons/thumbs-up-20.svg",
  "global-thumbs-down-20": "chrome://global/skin/icons/thumbs-down-20.svg",
  "global-close-fill": "chrome://global/skin/icons/close-fill.svg",
  "global-info-filled": "chrome://global/skin/icons/info-filled.svg",
  "global-warning-fill-12": "chrome://global/skin/icons/warning-fill-12.svg",
  "global-security-warning": "chrome://global/skin/icons/security-warning.svg",
  "global-security-broken": "chrome://global/skin/icons/security-broken.svg",
  "global-undo": "chrome://global/skin/icons/undo.svg",
  "global-arrow-counterclockwise-16": "chrome://global/skin/icons/arrow-counterclockwise-16.svg",
  "global-plus-20": "chrome://global/skin/icons/plus-20.svg",
  "global-minus": "chrome://global/skin/icons/minus.svg",
  "global-sun": "chrome://global/skin/icons/sun.svg",
  "global-moon": "chrome://global/skin/icons/moon.svg",
  "global-link": "chrome://global/skin/icons/link.svg",
  "global-folder": "chrome://global/skin/icons/folder.svg",
  "global-print": "chrome://global/skin/icons/print.svg",
  "global-settings": "chrome://global/skin/icons/settings.svg",
  "global-heart": "chrome://global/skin/icons/heart.svg",
  "global-reload": "chrome://global/skin/icons/reload.svg"
}));
  const iconLabels={
  "browser-new-tab": "new tab",
  "browser-closed-tabs": "closed tabs",
  "browser-open-tabs": "open tabs",
  "browser-tabs": "tabs",
  "browser-search-tabs": "search tabs",
  "browser-synced-tabs": "synced tabs",
  "browser-taskbar-tabs-add-tab": "Add tab",
  "browser-taskbar-tabs-move-tab": "Move tab",
  "browser-tab-crashed": "tab crashed",
  "browser-split-view-left-16": "split view left",
  "browser-split-view-right-16": "split view right",
  "browser-sidebar-collapsed": "sidebar collapsed",
  "browser-sidebar-expanded": "sidebar expanded",
  "browser-sidebar-collapsed-right": "sidebar collapsed right",
  "browser-sidebar-expanded-right": "sidebar expanded right",
  "browser-bookmarks-toolbar": "Bookmarks toolbar",
  "browser-topsites": "topsites",
  "browser-sync": "sync",
  "browser-send-tab": "send tab",
  "browser-sort": "sort",
  "browser-import": "import",
  "browser-reader-mode": "reader mode",
  "browser-grid-sparkle": "grid sparkle",
  "browser-history-20": "history",
  "browser-lightning-bolt": "lightning bolt",
  "browser-contrast": "contrast",
  "browser-calendar-24": "calendar",
  "browser-payment-methods-16": "Payment methods",
  "browser-personal-info-16": "personal info",
  "browser-device-desktop": "device desktop",
  "browser-device-phone": "device phone",
  "browser-device-tablet": "device tablet",
  "browser-device-tv": "device tv",
  "browser-device-vr": "device vr",
  "browser-login": "login",
  "browser-fingerprint": "fingerprint",
  "browser-tracking-protection-active": "tracking protection active",
  "browser-tracking-protection-disabled": "tracking protection disabled",
  "browser-trust-icon-insecure": "Insecure connection",
  "browser-trust-icon-warning": "Connection warning",
  "global-find-in-page-24": "find in page (alt)",
  "global-clipboard": "clipboard (alt)",
  "global-edit-outline": "edit outline (alt)",
  "global-highlighter-24": "highlighter (alt)",
  "global-comment-24": "comment (alt)",
  "global-highlights": "highlights (alt)",
  "global-tab-notes": "tab notes (alt)",
  "global-open-in-new": "Open in new window",
  "global-pdf": "pdf (alt)",
  "global-page-portrait": "page portrait (alt)",
  "global-page-landscape": "page landscape (alt)",
  "global-presentation-mode-24": "presentation mode (alt)",
  "global-color-picker-20": "color picker (alt)",
  "global-swap-horizontal-20": "swap horizontal (alt)",
  "global-move-16": "move (alt)",
  "global-performance": "performance (alt)",
  "global-local-host": "local host (alt)",
  "global-newsfeed": "newsfeed (alt)",
  "global-users": "users (alt)",
  "global-experiments": "experiments (alt)",
  "global-plugin": "plugin (alt)",
  "global-cursor-arrow": "cursor arrow (alt)",
  "global-eye": "Show",
  "global-eye-slash": "Hide",
  "global-double-checkmark": "double checkmark (alt)",
  "global-check-filled": "check filled (alt)",
  "global-rating-star": "rating star (alt)",
  "global-thumbs-up-20": "thumbs up (alt)",
  "global-thumbs-down-20": "thumbs down (alt)",
  "global-close-fill": "close fill (alt)",
  "global-info-filled": "info filled (alt)",
  "global-warning-fill-12": "warning fill 12 (alt)",
  "global-security-warning": "security warning (alt)",
  "global-security-broken": "security broken (alt)",
  "global-undo": "undo (alt)",
  "global-arrow-counterclockwise-16": "arrow counterclockwise (alt)",
  "global-plus-20": "plus (alt)",
  "global-minus": "minus (alt)",
  "global-sun": "sun (alt)",
  "global-moon": "moon (alt)",
  "global-link": "link (alt)",
  "global-folder": "folder (alt)",
  "global-print": "print (alt)",
  "global-settings": "settings (alt)",
  "global-heart": "heart (alt)",
  "global-reload": "reload (alt)"
};
  const iconUrl=name=>extraIcons.get(name)||'chrome://browser/skin/zen-icons/'+(name==='more'?'menu':name)+'.svg';
  const availableIcons=new Set(Object.values(iconSets).flat());
  function parentsFor(id){
    try{
      const raw=JSON.parse(prefs.getStringPref('parents.'+id,'[]'));
      if(!Array.isArray(raw))return [];
      const seen=new Set(),result=[];
      for(const p of raw){
        if(!p||!/^parent\.[a-z0-9-]+$/.test(p.key)||typeof p.label!=='string'||!Array.isArray(p.members))continue;
        const members=p.members.filter(k=>typeof k==='string'&&!seen.has(k)&&
          (k.startsWith('sep.')||items.some(a=>a.menu===id&&a.key===k&&!fixed.has(a.ids[0])&&a.ids[0]!=='context-navigation')));
        if(!members.length)continue;
        for(const k of members)seen.add(k);
        result.push({key:p.key,label:p.label.slice(0,48),members:[...new Set(members)]});
      }
      return result;
    }catch{return []}
  }
  const parentItem=p=>({...p,parent:true,icon:'folder',group:'Custom parent',ids:[]});
  function mountParents(root,state){
    const groups=parentsFor(root.id);
    if(!groups.length)return;
    const entries=state.originalEntries||layout(root,[]).entries;
    state.parents=[];
    for(const p of groups){
      const members=[...entries].filter(([n,a])=>p.members.includes(a.key)&&
        (n.localName==='menu'||n.localName==='menuitem'||n.localName==='menuseparator'));
      const available=members.some(([n,a])=>!a.divider&&!flag(a.key)&&visible(n));
      if(!available)continue;
      const menu=document.createXULElement('menu'),popup=document.createXULElement('menupopup');
      menu.setAttribute('label',p.label);
      menu.setAttribute('data-studio-parent',p.key);
      menu.classList.add('menu-iconic');
      menu.style.setProperty('--menuitem-icon','url("'+iconUrl(glyph(parentItem(p)))+'")');
      menu.append(popup);
      root.insertBefore(menu,members[0][0]);
      const record={menu,popup,anchors:[],trimmed:[]};
      state.parents.push(record);
      for(const [node,a] of ranked(members,p.members,pair=>pair[1].key)){
        const anchor=document.createComment('studio-member');
        root.insertBefore(anchor,node);
        record.anchors.push({node,anchor});
        popup.append(node);
      }
      if(flag(p.key))menu.hidden=true;
      const img=menu.querySelector(':scope > .menu-icon');
      if(img){
        img.style.setProperty('content',menu.style.getPropertyValue('--menuitem-icon'),'important');
        img.style.setProperty('display','block','important');
        img.style.visibility='inherit';
        img.style.cssText+='; -moz-context-properties:fill,fill-opacity,stroke,stroke-opacity;fill:currentColor;stroke:currentColor;fill-opacity:1;margin-block:0;margin-inline-end:8px;flex:none;';
        img.style.width=img.style.height=iconSize()+'px';
        img.style.filter=weightFilter();
        if(glyph(parentItem(p))==='more')img.style.rotate='90deg';
      }
      popup.addEventListener('popupshowing',e=>{
        if(e.target===popup&&flag('clean',true))trim(popup,record);
      });
    }
  }
  function unmountParents(root,state){
    for(const {menu,popup,anchors,trimmed} of state.parents||[]){
      for(const n of trimmed)n.removeAttribute('data-ms-trim');
      for(const {node,anchor} of anchors){
        if(node.parentNode===popup&&anchor.parentNode===root)root.insertBefore(node,anchor);
        anchor.remove();
      }
      menu.remove();
    }
  }


  const past=[],future=[];
  function current(k){
    if(!prefs.prefHasUserValue(k))return null;
    if(k==='quickRow'||k.startsWith('parents.')||k.startsWith('order.')||k.startsWith('glyph.'))return prefs.getStringPref(k);
    if(k==='rowHeight'||k.startsWith('rowHeight.')||k==='quickHeight'||k==='quickColumns'||k==='quickSize'||k==='quickWeight'||k.startsWith('motion')||k==='iconSize'||k==='iconWeight')return prefs.getIntPref(k);
    return prefs.getBoolPref(k);
  }
  function write(k,v){
    if(v===null){if(prefs.prefHasUserValue(k))prefs.clearUserPref(k)}
    else if(typeof v==='boolean')prefs.setBoolPref(k,v);
    else if(typeof v==='number')prefs.setIntPref(k,v);
    else prefs.setStringPref(k,v);
  }
  function commit(menu,values){
    const changes=Object.entries(values).map(([key,next])=>({key,next,old:current(key)})).filter(c=>c.old!==c.next);
    if(!changes.length)return;
    for(const c of changes)write(c.key,c.next);
    past.push({menu,changes});if(past.length>80)past.shift();
    future.length=0;
    panel?.sync?.();
  }

  // Stable IDs for named dividers and a native-position key for anonymous ones.
  const dividerPref=(id,item)=>'divider.'+id+'.'+item.key;
  function layout(root,order,editor=false){
    const slots=[],entries=new Map();
    let anon=0,number=0;
    const children=Array.from(root?.children||[]);
    // SharingUtils creates this id-less submenu only when the tab popup opens.
    // Reserve the default slot in the editor without modifying the live menu.
    if(editor&&root?.id==='tabContextMenu'&&!children.some(n=>n.matches('menu.share-tab-url-item'))){
      const anchor=window.TabContextMenu?._altTabContextMenu?'context_shareSelectedTabs':'context_moveTabOptions';
      const index=children.findIndex(n=>n.id===anchor);
      if(index>=0)children.splice(index+1,0,{id:'shareParent'});
    }
    for(const n of children){
      let a=byId.get(n.id);
      if(!a&&root.id==='tabContextMenu'&&n.matches?.(groupSelector))a=byId.get('groupSelected');
      if(root.id==='tabContextMenu'&&n.matches?.('menu.share-tab-url-item'))a=byId.get('shareParent');
      if(n.localName==='menuseparator'){
        const key='sep.'+(n.id?'id.'+n.id:'anon.'+(++anon));
        a={key,divider:true,label:'Separator '+(++number),group:'Separators',ids:[]};
      }else if(a?.menu!==root.id)continue;
      entries.set(n,a);slots.push(n);
    }
    // Old orders did not store separators. Keep their original slots until edited.
    const hasLines=order.some(k=>k.startsWith('sep.'));
    const nodes=hasLines?slots:slots.filter(n=>!entries.get(n).divider);
    const sorted=ranked(nodes,order,n=>entries.get(n).key);
    const next=new Map(nodes.map((n,i)=>[n,sorted[i]]));
    return {entries,nodes,sorted,sequence:slots.map(n=>entries.get(next.get(n)||n))};
  }


  // Use Zen's existing image slots so menu labels, shortcuts, arrows and
  // pointer targets keep their native behavior. No mutation of menu nodes.
  const iconSheet=html('style');
  document.documentElement.append(iconSheet);
  function glyph(item){
    const override=prefs.getStringPref('glyph.'+item.key,'');
    return /^[a-z0-9-]+$/.test(override)?override:item.icon;
  }
  let iconRules='',iconState='';
  function buildIconRules(){
    const groups=new Map();
    for(const item of items){
      const name=glyph(item);
      if(!groups.has(name))groups.set(name,[]);
      for(const id of item.ids){
        groups.get(name).push(selectors(item.menu)+' '+selectors(id));
      }
    }
    // Alternate labels used by tab-group integrations and Zen builds.
    const fallback=(key,selector)=>{
      const name=glyph(items.find(a=>a.key===key));
      groups.get(name)?.push(selector);
    };
    fallback('hide.context_zen-edit-tab-icon','#tabContextMenu > [label^="Change Icon" i]');
    fallback('hide.groupSelected','#tabContextMenu [label^="Group Selected Tab" i]');
    const rules=[];
    for(const [name,targets] of groups){
      // Keep native state indicators and the horizontal page navigation strip.
      rules.push(`:is(menu,menuitem):is(${targets.join(',')}):not([type="radio"],[checked="true"],[checked=""],menugroup > *)
        > .menu-icon {
          display:block !important;
          visibility:inherit !important;
          content:url("${iconUrl(name)}") !important;
          ${name==='more'?'rotate:90deg !important;':''}
          -moz-context-properties:fill,fill-opacity,stroke,stroke-opacity;
          fill:currentColor !important;
          stroke:currentColor;
          fill-opacity:1;
          width:${iconSize()}px !important;
          height:${iconSize()}px !important;
          filter:${weightFilter()} !important;
          flex:none;
          margin-block:0 !important;
          margin-inline-end:8px !important;
        }`);
    }
    return rules.join('\n');
  }
  const number=(k,def,min,max)=>Math.min(max,Math.max(min,prefs.getIntPref(k,def)));
  const motion=()=>({mode:number('motionStyle',1,0,2),ms:number('motionTime',160,60,500),amount:number('motionAmount',6,1,16)});
  const running=new WeakMap();
  function play(target,{mode,ms,amount},sub=false,exit=false){
    running.get(target)?.cancel();
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let start='none';
    if(mode===1){
      start='translateY(-'+amount+'px)';
      if(sub){
        const popup=target.closest?.('menupopup')||target.getRootNode().host;
        const left=popup?.parentElement?.getBoundingClientRect().left>target.getBoundingClientRect().left;
        start='translateX('+(left?amount:-amount)+'px)';
      }
    }else if(mode===2)start='scale('+(1-amount/100)+')';
    running.set(target,target.animate([{opacity:exit&&!target.classList.contains('motionDemo')?1:0,transform:start},{opacity:1,transform:'none'}],
      {duration:ms,direction:exit?'reverse':'normal',easing:'cubic-bezier(.18,.8,.24,1)'}));
  }
  const closingMenus=new Map();
  function clearClose(n){
    if(!closingMenus.has(n))return;
    const previous=closingMenus.get(n);
    closingMenus.delete(n);
    n.removeAttribute('data-ms-exit');
    n.style.removeProperty('--ms-exit-time');
    if(previous===null)n.removeAttribute('animate');else n.setAttribute('animate',previous);
  }
  function animatePopup(e){
    const n=e.target;
    if(e.type==='popuphidden'||e.type==='popupshowing'){clearClose(n);return}
    if(!flag('enabled',true)||!flag('animate')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    if(n.id==='appMenu-popup'){
      const view=n.querySelector('panelmultiview');
      if(view&&e.type==='popupshown'&&flag('animateOpen',true))play(view,motion());
      return;
    }
    if(n.localName!=='menupopup'||!roots.some(id=>n.closest('#'+CSS.escape(id))))return;
    const sub=!!n.parentElement?.closest('menupopup');
    const box=n.shadowRoot?.querySelector('arrowscrollbox')||n;
    if(e.type==='popupshown'){
      if(flag(sub?'animateSub':'animateOpen',true))play(box,motion(),sub);
    }else if(!sub&&flag('animateClose',true)&&!e.defaultPrevented){
      // Gecko waits for the popup's own opacity transition when animate is true.
      // Never cancel dismissal or replay commands. Forced closes can skip the transition.
      if(!closingMenus.has(n))closingMenus.set(n,n.getAttribute('animate'));
      const ms=number('motionExit',110,60,400);
      n.setAttribute('animate','true');
      n.style.setProperty('--ms-exit-time',ms+'ms');
      n.setAttribute('data-ms-exit','');
      void getComputedStyle(n).opacity;
      play(box,{...motion(),ms},false,true);
      window.queueMicrotask(()=>{if(e.defaultPrevented){clearClose(n);running.get(box)?.cancel()}});
    }
  }
  const motionEvents=['popupshowing','popupshown','popuphiding','popuphidden'];
  for(const type of motionEvents)window.addEventListener(type,animatePopup,true);

  const quickHeight=()=>number('quickHeight',40,28,60);
  const quickColumns=()=>number('quickColumns',6,1,6);
  const quickSize=()=>number('quickSize',iconSize(),12,32);
  const quickWeight=()=>number('quickWeight',iconWeight(),0,3);
  const quickConfig=()=>({columns:quickColumns(),size:quickSize(),weight:quickWeight(),height:quickHeight()});
  // Only rendered commands occupy grid cells.
  function quickGrid(group,count,{columns,size,height,weight=quickWeight()}=quickConfig()){
    const cols=Math.max(1,Math.min(count,columns));
    const row=Math.max(height,size+4);
    group.style.setProperty('--ms-cols',String(cols));
    group.style.setProperty('--ms-quick-weight',weightFilter(weight));
    group.style.setProperty('--ms-row',row+'px');
    group.style.setProperty('--ms-quick-size',size+'px');
    group.style.setProperty('--ms-quick-width',(cols*Math.max(32,size+8)+(cols-1)*2+8)+'px');
    return row;
  }
  const quickKeys=()=>[...new Set(prefs.getStringPref('quickRow','').split(',').filter(Boolean))];
  function mountQuick(root,state){
    const keys=quickKeys();
    if(!keys.length)return;
    const group=document.createXULElement('menugroup');
    group.setAttribute('data-ms-quick','');
    const records=[];
    state.quick={group,records};
    for(const key of keys){
      const pair=[...state.originalEntries].find(([n,a])=>a.key===key&&n.parentNode===root&&
        n.localName==='menuitem'&&!n.hasAttribute('type')&&!flag(key)&&visible(n));
      if(!pair)continue;
      const [node,a]=pair,anchor=document.createComment('quick row');
      root.insertBefore(anchor,node);
      records.push({node,anchor,tooltip:node.getAttribute('tooltiptext'),aria:node.getAttribute('aria-label')});
      const title=node.getAttribute('label')||a.label;
      node.setAttribute('tooltiptext',title);
      node.setAttribute('aria-label',title);
      const name=glyph(a);
      node.style.setProperty('--ms-quick-image','url("'+iconUrl(name)+'")');
      node.style.setProperty('--ms-quick-turn',name==='more'?'90deg':'0deg');
      group.append(node);
    }
    if(records.length){quickGrid(group,records.length);root.prepend(group)}
  }
  function restoreQuick(state){
    if(!state.quick)return;
    for(const {node,anchor,tooltip,aria} of state.quick.records){
      for(const [k,v] of [['tooltiptext',tooltip],['aria-label',aria]])
        if(v===null)node.removeAttribute(k);else node.setAttribute(k,v);
      node.style.removeProperty('--ms-quick-image');node.style.removeProperty('--ms-quick-turn');
      anchor.replaceWith(node);
    }
    state.quick.group.remove();
  }
  function extraRules(show){
    if(!flag('enabled',true))return '';
    const dims='width:'+iconSize()+'px!important;height:'+iconSize()+'px!important;filter:'+weightFilter()+'!important;flex:none!important';
    return 'menupopup[data-ms-exit]{transition:opacity var(--ms-exit-time) ease-in!important;opacity:0!important;pointer-events:none!important}'+
      (show?'#appMenu-popup toolbarbutton.subviewbutton > .toolbarbutton-icon {max-width:none!important;max-height:none!important;'+dims+'}':'')+
      '#tabContextMenu > [data-ms-quick]{display:grid!important;grid-template-columns:repeat(var(--ms-cols),minmax(0,1fr))!important;grid-auto-rows:var(--ms-row)!important;min-width:var(--ms-quick-width)!important;box-sizing:border-box!important;height:auto!important;padding:1px 4px!important;margin-bottom:3px;gap:2px;border-bottom:'+(flag('lines')||flag('lines.tabContextMenu')?'0':'1px solid color-mix(in srgb,currentColor 18%,transparent)')+'}'+
      '#tabContextMenu [data-ms-quick] > menuitem:not([hidden]){display:flex!important;flex-direction:column!important;gap:2px!important;min-width:0!important;align-items:center!important;justify-content:center!important;height:100%!important;max-height:none!important;min-height:0!important;padding:0 3px!important;margin:0!important}'+
      '#tabContextMenu [data-ms-quick] > menuitem > :not(.menu-icon){display:none!important}'+
      '#tabContextMenu [data-ms-quick] > menuitem > .menu-icon{display:block!important;visibility:inherit!important;content:var(--ms-quick-image)!important;rotate:var(--ms-quick-turn);margin:0!important;-moz-context-properties:fill,stroke;fill:currentColor;stroke:currentColor;width:var(--ms-quick-size)!important;height:var(--ms-quick-size)!important;max-width:none!important;max-height:none!important;flex:none!important;filter:var(--ms-quick-weight)!important}';
  }

  function refreshIcons(){
    const show=flag('enabled',true)&&flag('icons');
    const state=[show,flag('enabled',true),flag('lines'),flag('lines.tabContextMenu'),quickHeight(),iconSize(),iconWeight()].join('-');
    if(state===iconState)return;
    iconState=state;
    iconRules=show?buildIconRules():'';
    iconSheet.textContent=iconRules+extraRules(show);
  }
  function refresh(subject,topic,key){
    if(key?.includes("glyph."))iconState="";
    refreshIcons();
    const rules=[];
    if(flag('enabled',true)){
      for(const item of items)if(flag(item.key))
        for(const id of item.ids)rules.push(selectors(item.menu)+' '+selectors(id));
      for(const id of roots)if(flag('lines')||flag('lines.'+id))
        rules.push(selectors(id)+' menuseparator');
      rules.push('[data-ms-trim]','[data-ms-divider-hidden]');
    }
    sheet.textContent=(rules.length?rules.join(',\n')+'{display:none!important}':'')+heightRules();
    applyApp();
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
  // Custom layouts include native separators. Unmanaged entries retain their slots.
  function arrange(root,order){
    const {entries,nodes,sorted}=layout(root,order);
    // A user-positioned divider can otherwise stay hidden with its former command.
    const exposed=[];
    for(const node of nodes){
      const item=entries.get(node);
      if(item.divider&&order.includes('show.'+item.key)&&node.hasAttribute('hidden')){
        exposed.push([node,node.getAttribute('hidden')]);node.removeAttribute('hidden');
      }
    }
    active.get(root).exposed=exposed;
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
    restoreQuick(state);
    unmountParents(root,state);
    for(const node of state.hiddenDividers||[])node.removeAttribute('data-ms-divider-hidden');
    for(const [node,value] of state.exposed||[])node.setAttribute('hidden',value);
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
      const grouped=parentsFor(root.id).length>0;
      // Resolve separator identity before moving anything. Anonymous dividers
      // are numbered in Zen's own sequence, never in the displayed order.
      const hasHidden=prefs.getChildList('divider.'+root.id+'.').length>0;
      const quick=root.id==="tabContextMenu"&&quickKeys().length;
      if(grouped||hasHidden||quick)state.originalEntries=layout(root,[]).entries;
      if(hasHidden){
        state.hiddenDividers=[];
        for(const [node,item] of state.originalEntries){
          if(!item.divider||!flag(dividerPref(root.id,item)))continue;
          node.setAttribute('data-ms-divider-hidden','');
          state.hiddenDividers.push(node);
        }
      }
      if(order.length)state.slots=arrange(root,order);
      if(grouped)mountParents(root,state);
      if(quick)mountQuick(root,state);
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
      i.style.backgroundImage='url("'+iconUrl(name)+'")';
      if(name==='more')i.style.rotate='90deg';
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
      b.onchange=()=>edit({[key]:b.checked});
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
    const heights=button(header,'Row height',heightDialog,null,'heightOpen');
    button(header,'Animation',motionDialog,null,'motionOpen');
    button(header,'Backups',showBackups,'save','backupOpen');
    button(header,'Preview menu',preview,null,'primary');
    const exit=button(header,'',close,'close');exit.setAttribute('aria-label','Close Menu Studio');exit.title='Close (Esc)';
    const rail=el(main,'nav','rail'),section=el(main,'section'),title=el(section,'div','title');
    const heading=el(title,'h1'),count=el(title,'span'),actions=el(title,'div','actions');
    const quickButton=button(actions,'Quick row',quickDialog,null,'quickOpen');
    button(actions,'Reset order',askReset,'history','resetOrder');
    button(actions,'Show all',()=>{
      const resets={};
      for(const a of [...data,...ungrouped]){
        const key=a.divider?dividerPref(id,a):a.key;
        if(flag(key))resets[key]=a.divider?null:false;
      }
      edit(resets);
      render();
    },'check');
    const grid=el(section,'div','grid');
    const footer=el(main,'footer');
    const all=check(footer,'Hide all separators','lines');
    const here=check(footer,'Hide in this menu','lines.'+roots[0]);
    here.onchange=()=>edit({['lines.'+id]:here.checked});
    all.addEventListener('change',()=>here.disabled=all.checked);
    el(footer,'div','space');
    const iconToggle=check(footer,'Menu icons','icons');
    iconToggle.parentElement.title='Use Studio icons in context menus and adjust Zen application menu icons';
    const custom=check(footer,'Custom order','sort',true);
    const enabledBox=check(footer,'Enabled','enabled',true);
    for(const b of [custom,enabledBox])b.addEventListener('change',load);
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
    const names=['Tabs','App menu (…)','Web content','Folders','Workspaces','Sidebar & Toolbar','Bookmarks','Downloads','Extensions','Move tab','Close tabs'];
    const glyphs=['tab','menu','network','folder','sidebars-right','sliders','bookmark','downloads','extension','move-cursor','close'];
    let id=roots[0],data=[],drag=null;
    const nav=roots.map((key,i)=>{
      if([0,5,9].includes(i))el(rail,'h4','',({0:'Browser',5:'Tools',9:'Tab submenus'})[i]);
      const b=button(rail,names[i],()=>{id=key;load()},glyphs[i]);
      b.title=menus[key];el(b,'small','',key===APP?appRows().filter(a=>!a.divider).length:items.filter(a=>a.menu===key).length);
      return b;
    });
    filterDefs(shadow);
    add(shadow,'style',`
      button[hidden]{display:none}
      button:disabled{opacity:.38;cursor:default}
      .row{user-select:none;cursor:pointer}
      .row.picked,.row.picked:hover{background:var(--tint);color:var(--legible,var(--strong))}
      .row.under{box-shadow:inset 0 -2px var(--accent)}
      .row.separator{height:16px;cursor:grab}
      .row.separator input[type=checkbox]{width:13px;height:13px;margin:0 1px;accent-color:var(--accent);opacity:.78}
      .row.separator:hover input[type=checkbox]{opacity:1}
      .row.separator input[type=checkbox]:disabled{opacity:.35;cursor:default}
      .row.separator.muted .rule{opacity:.65}
      .separator .grip{height:10px}
      .rule{height:1px;flex:1;background:color-mix(in srgb,var(--muted) 43%,transparent)}
      .muted .rule{background:none;border-top:1px dashed var(--muted)}
      .picked .rule,.separator:hover .rule{height:2px;background:var(--legible,var(--strong))}
      .title{flex-wrap:wrap;gap:5px}
      .actions{flex-wrap:wrap;gap:1px}
      .actions button{padding:6px 7px}
      .actions .shift i{display:inline-block}
      .actions .shift{color:var(--legible,var(--strong));background:var(--tint)}
      .hint{font-size:12px;color:var(--muted);padding:0 22px 5px}
      .adjust{padding:8px 10px;display:grid;gap:6px}
      .adjust label{justify-content:space-between;gap:6px;font-size:12px}
      .adjust output{color:var(--legible,var(--strong))}
      .adjust input{padding:0;margin:0;width:100%;height:16px}
      .adjust .examples{display:flex;align-items:center;justify-content:space-around;height:26px}
      .examples i,.sample i{width:var(--ms-size);height:var(--ms-size);filter:var(--ms-weight)}
      .rail .adjust button{justify-content:center;padding:4px 0;font-size:12px;color:var(--muted)}
      .rail h4{margin:11px 10px 5px}.rail button{padding-block:7px}
      .rail{scrollbar-width:thin}
      .rail button{gap:6px;font-size:13px}
      @media(max-width:1020px){.rail button{font-size:12px}.rail button small{display:none}.rail button{padding-inline:5px}}
      .title h1{white-space:nowrap}
      @media(min-width:761px) and (max-height:820px){
        .row{height:clamp(20px,calc((100dvh - 295px) / 22),24px)}
        .row.separator{height:15px}
      }
      @media(max-width:760px){.adjust{min-width:166px;display:flex;align-items:center}.adjust input{width:80px}.rail .adjust button{width:auto}.title{padding:6px 10px}.hint{padding-inline:10px}.rail .examples{display:none}}
    `);
    const adjust=el(rail,'div','adjust');
    function slider(label,key,min,max){
      const l=el(adjust,'label','',label),out=el(l,'output');
      const input=el(adjust,'input');input.type='range';input.min=min;input.max=max;input.step=1;
      input.setAttribute('aria-label',label);
      input.oninput=paintIcons;
      input.onchange=()=>edit({[key]:Number(input.value)});
      return [input,out];
    }
    const [size,sizeOut]=slider('Icon size','iconSize',12,24);
    const [weight,weightOut]=slider('Thickness','iconWeight',0,3);
    const examples=el(adjust,'div','examples');
    for(const name of ['reload','folder','bookmark','pin'])icon(examples,name);
    button(adjust,'Reset icons',()=>edit({iconSize:null,iconWeight:null}));
    const undo=button(actions,'Undo',()=>historyStep(false),'u-turn-to-left');
    const redo=button(actions,'Redo',()=>historyStep(true));
    undo.title='Undo (Ctrl + Z)';redo.title='Redo (Ctrl + Y or Ctrl + Shift + Z)';
    const up=button(actions,'',()=>step(-1),'arrow-up','shift');
    const down=button(actions,'',()=>step(1),'arrow-down','shift');
    const clear=button(actions,'Clear',()=>clearChoice(),null,'shift');
    up.setAttribute('aria-label','Move selection up');down.setAttribute('aria-label','Move selection down');
    up.title='Move selection up';down.title='Move selection down';
    const hint=el(section,'div','hint');
    grid.before(hint);
    for(const b of [all,here])b.addEventListener('change',render);

    // Use the same assets for the action list, preview and native popup.
    const picker=el(shadow,'div','overlay');picker.hidden=true;
    const tray=el(picker,'div','preview choices');
    const pickerHeader=el(tray,'header'),pickerTitle=el(pickerHeader,'span');
    el(pickerHeader,'div','space');
    let pickerFocus=null;
    const closePicker=()=>{
      picker.hidden=true;main.inert=!manager.hidden;
      manager.inert=false;
      if(!manager.hidden){badge.focus();return}
      pickerFocus?.focus({preventScroll:true});
    };
    const dismissPreview=panel.dismiss;
    panel.dismiss=()=>{if(picker.hidden)return dismissPreview();closePicker();return true};
    let picking=null;
    const choose=name=>{
      if(picking===draft){draft.symbol=name||'folder';showBadge();closePicker();return}
      edit({['glyph.'+picking.key]:name});closePicker();render();
      Array.from(grid.querySelectorAll('.row')).find(n=>n.dataset.key===picking.key)?.querySelector('button')?.focus({preventScroll:true});
    };
    button(pickerHeader,'Default',()=>choose(null));
    button(pickerHeader,'Close',closePicker);
    const iconFind=el(tray,'input');
    iconFind.placeholder='Search '+availableIcons.size+' icons';iconFind.type='search';iconFind.setAttribute('aria-label','Search icons');
    const category=el(tray,'select','iconCategory');category.setAttribute('aria-label','Icon category');
    el(category,'option','','All icons ('+availableIcons.size+')').value='';
    for(const [group,icons] of Object.entries(iconSets))el(category,'option','',group+' ('+icons.length+')').value=group;
    const palette=el(tray,'div','palette');
    const noResults=el(tray,'p','empty','No icons match. Try another category or search.');noResults.hidden=true;
    const iconLabel=name=>iconLabels[name]||name.replaceAll('-',' ');
    for(const name of [...availableIcons].sort((a,b)=>iconLabel(a).localeCompare(iconLabel(b)))){
      const b=button(palette,iconLabel(name),()=>choose(name),name);
      b.title=name==='more'?'More / Others':name;b.dataset.name=name;
      b.dataset.search=name==='more'?'more others other vertical ellipsis three dots':name==='menu'?'menu horizontal ellipsis three dots':b.textContent;
    }
    category.onchange=iconFind.oninput=()=>{
      const q=iconFind.value.trim().toLowerCase().replaceAll('-',' ');
      const allowed=category.value?iconSets[category.value]:null;
      let matches=0;
      for(const b of palette.children){
        b.hidden=!!(allowed&&!allowed.includes(b.dataset.name))||!(b.dataset.search+' '+b.dataset.name.replaceAll('-',' ')).toLowerCase().includes(q);
        if(!b.hidden)matches++;
      }
      noResults.hidden=matches>0;tray.scrollTop=0;
    };
    function openPicker(a){
      pickerFocus=shadow.activeElement;picking=a;pickerTitle.textContent=a===draft?'Parent icon':a.label;
      if(a===draft)manager.inert=true;
      shadow.append(picker);category.value='';iconFind.value='';iconFind.oninput();
      for(const b of palette.children)b.classList.toggle('chosen',b.dataset.name===(a===draft?draft.symbol:glyph(a)));
      picker.hidden=false;main.inert=true;
      tray.scrollTop=0;iconFind.focus();
    }
    picker.onclick=e=>{if(e.target===picker)closePicker()};
    add(shadow,'style',`
      .choices{width:min(490px,95vw)}
      .choices .palette{display:grid;grid-template-columns:repeat(auto-fit,minmax(38px,1fr));gap:4px;padding:12px 3px}
      .palette button{height:36px;padding:0;justify-content:center}
      .palette button.chosen,.palette button:hover,.iconFocus:hover{background:var(--tint);color:var(--legible,var(--strong))}
      .row .iconFocus{padding:2px;flex:none;border-radius:4px}
      .row.off .iconFocus i{opacity:.55}
    `);


    let ungrouped=[],parents=[],draft=null;
    const canNest=a=>id!==APP&&!a.parent&&!locked(a)&&a.ids[0]!=='context-navigation';
    const groupButton=button(actions,'New parent',()=>showParent(null),'folder');
    groupButton.title='Group selected commands or choose commands in the next window';
    const manager=el(shadow,'div','overlay');manager.hidden=true;
    const form=el(manager,'div','preview parentForm');
    form.setAttribute('role','dialog');form.setAttribute('aria-label','Edit parent menu');
    const formHead=el(form,'header'),formTitle=el(formHead,'strong');
    el(formHead,'div','space');
    const cancelParent=()=>{manager.hidden=true;draft=null;main.inert=false;groupButton.focus()};
    button(formHead,'Cancel',cancelParent);
    const saveParent=button(formHead,'Save',saveDraft,null,'primary');
    const nameLine=el(form,'div','nameLine');
    const badge=button(nameLine,'',()=>openPicker(draft),'folder','badge');
    badge.title='Choose a parent icon';badge.setAttribute('aria-label',badge.title);
    const titleInput=el(nameLine,'input');titleInput.placeholder='Parent name, e.g. Tab tools';titleInput.maxLength=48;
    titleInput.setAttribute('aria-label','Parent name');
    const parentNote=el(form,'p','parentNote');
    const filterInput=el(form,'input');filterInput.type='search';filterInput.placeholder='Find commands';
    filterInput.setAttribute('aria-label',filterInput.placeholder);
    const hiddenLabel=el(form,'label','showHidden');
    const reveal=el(hiddenLabel,'input');reveal.type='checkbox';
    el(hiddenLabel,'span','','Show hidden menus');
    reveal.onchange=()=>{drawMembers();memberList.scrollTop=0};
    const isHidden=a=>draft.hidden.get(a.key)??flag(a.key);
    const memberList=el(form,'section','memberList');
    const formFoot=el(form,'footer'),memberCount=el(formFoot,'span');
    el(formFoot,'div','space');
    const ungroup=button(formFoot,'Ungroup',()=>{
      const key=draft.key;
      edit({['parents.'+id]:JSON.stringify(parents.filter(p=>p.key!==key)),['glyph.'+key]:null,[key]:null});
      cancelParent();load();
    });
    ungroup.title='Remove this parent and return its commands to the main menu';
    const prevDismiss=panel.dismiss;
    panel.dismiss=()=>{
      if(!picker.hidden)return prevDismiss();
      if(manager.hidden)return prevDismiss();
      cancelParent();return true;
    };
    manager.onclick=e=>{if(e.target===manager)cancelParent()};
    function showBadge(){
      badge.replaceChildren();icon(badge,draft.symbol||'folder');
    }
    function showParent(p){
      const key=p?.key||'parent.'+window.crypto.randomUUID();
      const blocked=new Set(parents.filter(other=>other.key!==key).flatMap(other=>other.members));
      const pool=ungrouped.filter(a=>canNest(a)&&!blocked.has(a.key));
      const members=p?p.members.slice():pool.filter(a=>!a.divider&&!flag(a.key)&&chosen.has(a.key)).map(a=>a.key);
      draft={key,label:p?.label||'New parent',icon:'folder',symbol:p?glyph(p):'folder',pool,members,hidden:new Map()};
      formTitle.textContent=p?'Edit parent':'New parent';
      titleInput.value=p?.label||'';filterInput.value='';reveal.checked=false;ungroup.hidden=!p;
      parentNote.textContent='Click the icon to change it. Check commands to include them. Arrows set their order inside the submenu.';
      showBadge();drawMembers();manager.hidden=false;main.inert=true;
      memberList.scrollTop=0;titleInput.focus();titleInput.select();
    }
    function validateDraft(){
      const included=draft.pool.filter(a=>!a.divider&&draft.members.includes(a.key));
      const hiddenCount=included.filter(isHidden).length;
      memberCount.textContent=included.length+' included'+(hiddenCount?' ('+hiddenCount+' hidden)':'');
      saveParent.disabled=!titleInput.value.trim()||!draft.pool.some(a=>!a.divider&&draft.members.includes(a.key));
    }
    titleInput.oninput=validateDraft;
    titleInput.onkeydown=e=>{if(e.key==='Enter'&&!saveParent.disabled)saveDraft()};
    filterInput.oninput=()=>{drawMembers();memberList.scrollTop=0};
    function drawMembers(){
      const scroll=memberList.scrollTop;
      memberList.replaceChildren();
      const query=filterInput.value.trim().toLowerCase();
      const list=ranked(draft.pool,draft.members,a=>a.key);
      const visibleMembers=list.filter(a=>!a.divider&&draft.members.includes(a.key)&&(reveal.checked||!isHidden(a)));
      let pending=false,shown=0;
      for(const a of list){
        // Older parents may contain separators. Keep them without interactive controls.
        if(a.divider){pending=true;continue}
        const hidden=isHidden(a);
        if(hidden&&!reveal.checked)continue;
        if(!a.label.toLowerCase().includes(query))continue;
        if(pending&&shown&&!query)el(memberList,'hr','memberDivider');
        pending=false;shown++;
        const i=draft.members.indexOf(a.key);
        const line=el(memberList,'div',i>=0?'member inside':'member');
        const lab=el(line,'label'),box=el(lab,'input');box.type='checkbox';box.checked=i>=0;
        icon(lab,glyph(a));el(lab,'span','',a.label);
        box.onchange=()=>{
          if(box.checked)draft.members.push(a.key);else draft.members.splice(i,1);
          drawMembers();
        };
        if(i<0){
          if(hidden)el(line,'small','hiddenTag','Hidden');
          continue;
        }
        const vis=button(line,hidden?'Show':'Hide',()=>{draft.hidden.set(a.key,!hidden);drawMembers()});
        vis.title='Toggle visibility in the actual menu';
        for(const step of [-1,1]){
          const neighbor=visibleMembers[visibleMembers.indexOf(a)+step];
          const b=button(line,'',()=>{
            if(!neighbor)return;
            const pos=draft.members.indexOf(neighbor.key);
            [draft.members[pos],draft.members[i]]=[draft.members[i],draft.members[pos]];
            drawMembers();
          },step<0?'arrow-up':'arrow-down');
          b.title=step<0?'Move up':'Move down';b.setAttribute('aria-label',b.title);
          b.disabled=!neighbor||!!query;
        }
      }
      if(!shown)el(memberList,'p','empty',reveal.checked?'No matching commands.':'No matches. Try Show hidden menus.');
      memberList.scrollTop=scroll;validateDraft();
    }
    function saveDraft(){
      if(!draft||saveParent.disabled)return;
      const {key,members,symbol,hidden}=draft;
      const next=parents.filter(p=>p.key!==key);
      next.push({key,label:titleInput.value.trim(),members});
      edit({['parents.'+id]:JSON.stringify(next),['glyph.'+key]:symbol==='folder'?null:symbol,...Object.fromEntries(hidden)});
      cancelParent();load();
      grid.querySelector('[data-key="'+key+'"]')?.scrollIntoView({block:'nearest'});
    }
    add(shadow,'style',`
      .choices{width:min(590px,94vw)}
      .choices .palette{grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}
      .palette button{flex-direction:column;gap:4px;height:62px;white-space:normal;line-height:13px;font-size:11px}
      .palette button i{display:block;width:19px;height:19px}
      .choices input,.parentForm input:not([type=checkbox]){padding:9px;border:1px solid var(--line);border-radius:8px;width:100%;background:var(--hover);min-width:0}
      .parentForm{width:min(550px,95vw);display:flex;flex-direction:column;gap:10px;padding:16px;max-height:85vh}
      .parentForm .memberList{overflow:auto;min-height:80px;display:block;scrollbar-width:thin}
      .parentForm .member{display:flex;align-items:center;gap:4px;padding:4px 6px;border-bottom:1px solid var(--line)}
      .member.inside{background:var(--soft)}
      .member label{flex:1;gap:8px;cursor:pointer;min-height:28px}
      .member button{padding:5px;font-size:12px}
      .member input[type=checkbox]{margin:0;order:-1}
      .nameLine{display:flex;align-items:center;gap:8px}
      .parentNote{margin:0;font-size:12px;color:var(--muted)}
      .parentForm footer{padding:6px 2px 0}
      .badge,.parentEdit{background:var(--tint);color:var(--legible,var(--strong))}
      .badge i{width:20px;height:20px}
      .row .parentEdit{padding:2px 8px;font-size:12px}
      .preview .sample .nested{display:block;padding:0 0 0 22px}
      .nested summary{display:flex;align-items:center;gap:10px;padding:6px 9px;cursor:pointer}
      .nested summary::after{content:'›';margin-left:auto}
      .nested[open] summary::after{transform:rotate(90deg)}
      .parentForm .showHidden{display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;width:fit-content}
      .showHidden input[type=checkbox]{margin:0}
      .memberList .memberDivider{height:1px;border:0;background:var(--line);margin:5px 8px;pointer-events:none}
      .member .hiddenTag{color:var(--muted);padding-right:6px}
    `);


    // Separate profile files survive preference resets. The name is metadata,
    // never part of a filesystem path.
    const modal=el(shadow,'div','overlay');modal.hidden=true;
    const card=el(modal,'div','preview backupCard');
    card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');
    let generation=0,returnFocus=null;
    const priorDismiss=panel.dismiss;
    function hideCard(){
      generation++;modal.hidden=true;main.inert=false;
      if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
    }
    panel.dismiss=()=>{if(modal.hidden)return priorDismiss();hideCard();return true};
    modal.onclick=e=>{if(e.target===modal)hideCard()};
    function cardStart(title){
      if(modal.hidden)returnFocus=shadow.activeElement;
      generation++;card.replaceChildren();card.setAttribute('aria-label',title);
      shadow.append(modal);main.inert=true;modal.hidden=false;
      const top=el(card,'header');el(top,'strong','',title);el(top,'span','space');
      return top;
    }
    add(shadow,'style',`
      .actions button.quickOpen,.actions button.resetOrder{font-weight:600}
      .actions button.quickOpen{background:var(--accent)!important;color:var(--button-ink,white)!important}
      .actions button.resetOrder{background:#bd3043!important;color:white!important}
      .actions button:is(.resetOrder,.quickOpen):hover{filter:brightness(1.12)}
      .quickControls{display:flex;align-items:center;gap:8px}.quickControls span{flex:1;text-align:center}
      .backupCard .quickEditor,.sample .quickSample{box-sizing:border-box;min-height:0;flex:none;padding:1px 4px;gap:3px}
      .backupCard:has(.quickEditor){gap:8px}
      .backupCard .quickEditor,.preview .sample .quickSample{
        display:grid;grid-template-columns:repeat(var(--ms-cols),minmax(0,1fr));grid-auto-rows:var(--ms-row);
        gap:2px;max-height:26vh;overflow:auto;scrollbar-width:thin;padding:3px;
      }
      .preview .sample .quickSample{max-height:none}
      .backupCard .quickEditor button,.preview .sample .quickSample>div{
        display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;
        height:100%;min-height:0;min-width:0;padding:0 3px;box-sizing:border-box;
      }
      .quickEditor button{cursor:grab}
      .preview .quickSample i{width:var(--ms-quick-size);height:var(--ms-quick-size);margin:0;flex:none;filter:var(--ms-quick-weight)}
      .quickEditor button.active{background:var(--accent)!important;color:var(--button-ink,white)!important}
      .quickEditor button.over{outline:2px solid var(--accent)}
      .motionLine,.quickPick,.quickSample{display:flex;align-items:center;gap:10px}
      .motionLine{min-height:32px}.motionLine span,.quickPick span{flex:1}
      .backupCard .motionLine input[type=checkbox]{flex:none;appearance:auto}
      .motionLine output{min-width:55px;text-align:right}
      .quickList{overflow:auto;min-height:110px;scrollbar-width:thin}
      .quickPick{padding:6px 10px;border-radius:7px;cursor:pointer}
      
      .heightSample{border:1px solid var(--line);border-radius:10px;overflow:hidden}
      .preview .heightSample>div,.preview .sample.sized>div:not(.quickSample),.preview .sample.sized details>div,.preview .sample.sized summary{
        height:var(--ms-preview-height);min-height:0;padding-block:0;box-sizing:border-box
      }
      .heightSample>div:nth-child(2){background:var(--tint)}
      .heightSample i{width:var(--ms-size);height:var(--ms-size);filter:var(--ms-weight)}
      .backupCard .motionLine input[type=range]{flex:1;min-width:0}
      .heightOpen{white-space:nowrap}
      @media(max-width:1050px){main>header{gap:6px;padding-inline:10px}main>header .brand span{display:none}main>header .search{min-width:80px;flex:1}main>header .search input{min-width:0}}
      .motionLine[hidden]{display:none}
      .backupCard .quickList button.quickPick{border-color:transparent;background:transparent;justify-content:flex-start;text-align:left}
      .backupCard .quickList button.quickPick:hover{background:var(--hover)}
      .backupCard .quickList button.quickPick.active{background:var(--tint);border-color:var(--accent)}
      .quickPick.active small{color:var(--strong);font-weight:700}
      .quickSample{justify-content:space-evenly;padding:9px;border:1px solid var(--line);border-radius:10px;min-height:42px}
      .quickSample i{margin:auto}.quickPick small{opacity:.8}
      .backupCard .motionDemo{border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--soft);display:flex;align-items:center;gap:10px}
      .row .quickIndex{font-size:10px;opacity:.75;white-space:nowrap}
    `);
    function heightDialog(){
      cardStart('Menu row height');
      const key=rowHeightKey(id);
      function setting(label,initial,inherit,fallback){
        const line=el(card,'label','motionLine');
        el(line,'span','',label);
        const use=el(line,'input');use.type='checkbox';use.checked=!initial;
        el(line,'small','',inherit);
        const bar=el(card,'div','motionLine');
        const slider=el(bar,'input');slider.type='range';slider.min=20;slider.max=48;
        slider.value=initial||fallback;slider.setAttribute('aria-label',label);
        const out=el(bar,'output');
        slider.oninput=update;use.onchange=update;
        return {use,slider,out,read:()=>use.checked?0:+slider.value};
      }
      const global=setting('Global row height',rowHeight(),'Zen default',30);
      const local=setting(names[roots.indexOf(id)],rowHeight(id),'Use global',rowHeight()||30);
      const example=el(card,'div','heightSample');
      for(const a of data.filter(a=>!a.divider&&!isOff(a)).slice(0,3))icon(el(example,'div','',a.label),glyph(a));
      el(card,'p','','Applies to menu commands. Quick row height is separate.');
      function update(){
        for(const x of [global,local]){
          x.slider.disabled=x.use.checked;
          const h=x.read()||global.read();
          x.out.textContent=h?h+' px':'Default';
          if(x===local&&x.use.checked)x.slider.value=h||30;
        }
        example.style.setProperty('--ms-preview-height',(local.read()||global.read()||30)+'px');
      }
      update();
      const bar=el(card,'footer');el(bar,'span','space');
      button(bar,'Cancel',hideCard);
      button(bar,'Save',()=>{hideCard();edit({rowHeight:global.read()||null,[key]:local.read()||null})},null,'primary');
      global.use.focus();
    }
    function motionDialog(){
      cardStart('Menu animation');
      const opts=motion(),line=label=>{const l=el(card,'label','motionLine');el(l,'span','',label);return l};
      const on=el(line('Enable menu animations'),'input','motionOn');on.type='checkbox';on.checked=flag('animate');
      const toggle=(label,key)=>{
        const b=el(line(label),'input',key);b.type='checkbox';b.checked=flag(key,true);return b;
      };
      const opening=toggle('Open menus','animateOpen'),closing=toggle('Close context menus','animateClose'),nested=toggle('Open submenus','animateSub');
      const type=el(line('Effect'),'select','iconCategory motionType');
      for(const t of ['Fade','Slide','Zoom'])el(type,'option','',t);
      type.selectedIndex=opts.mode;
      const range=(label,min,max,val,step)=>{
        const l=line(label),input=el(l,'input');input.type='range';
        Object.assign(input,{min,max,step,value:val});return [l,input,el(l,'output')];
      };
      const [,time,ms]=range('Opening duration',60,500,10*Math.round(opts.ms/10),10);
      const [,exitTime,exitMs]=range('Closing duration',60,400,number('motionExit',110,60,400),10);
      const [amountLine,amount,units]=range('Movement',1,16,opts.amount,1);
      const demo=el(card,'div','motionDemo','New tab');icon(demo,'plus');
      const values=()=>({mode:type.selectedIndex,ms:+time.value,amount:+amount.value});
      const update=()=>{
        exitMs.textContent=exitTime.value+' ms';ms.textContent=time.value+' ms';amountLine.hidden=!type.selectedIndex;
        units.textContent=amount.value+(type.selectedIndex===2?'%':' px');
      };
      let timer;
      const run=()=>{
        window.clearTimeout(timer);
        if(opening.checked||nested.checked)play(demo,values(),!opening.checked);
        if(closing.checked)timer=window.setTimeout(()=>{
          if(!demo.isConnected||modal.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
          play(demo,{...values(),ms:+exitTime.value},false,true);
        },+time.value+350);
      };
      for(const n of [type,time,amount,exitTime,opening,closing,nested]){n.oninput=update;n.onchange=()=>{update();run()}}
      update();
      el(card,'p','',matchMedia('(prefers-reduced-motion: reduce)').matches?'Reduced motion is on. Animations are paused.':'Applies to supported context menus and the Zen application menu.');
      const bar=el(card,'footer');button(bar,'Replay',run);el(bar,'span','space');
      button(bar,'Cancel',hideCard);button(bar,'Save',()=>{
        hideCard();edit({animate:on.checked,animateOpen:opening.checked,animateClose:closing.checked,animateSub:nested.checked,motionExit:+exitTime.value,motionStyle:type.selectedIndex,motionTime:+time.value,motionAmount:+amount.value});
      },null,'primary');
      on.focus();run();
    }
    function quickDialog(){
      cardStart('Tabs · Quick row');
      el(card,'p','','Drag icons or use the arrows to reorder. Extra commands wrap to the next row.');
      function control(label,cls,min,max,value){
        const line=el(card,'label','motionLine');el(line,'span','',label);
        const input=el(line,'input',cls);input.type='range';
        input.min=min;input.max=max;input.value=value;
        const out=el(line,'output');
        input.oninput=resize;
        return [input,out];
      }
      const [columns,columnOut]=control('Icons per row','quickColumns',1,6,quickColumns());
      const [size,sizeOut]=control('Quick row icon size','quickSize',12,32,quickSize());
      const [weight,weightOut]=control('Quick row thickness','quickWeight',0,3,quickWeight());
      const [height,readout]=control('Row height','quickHeight',28,60,quickHeight());
      const example=el(card,'div','quickSample quickEditor');
      const controls=el(card,'div','quickControls');
      let selected=quickKeys()[0],dragKey=null;
      const prev=button(controls,'←',()=>moveKey(selected,keys.indexOf(selected)-1),null,'quickLeft');
      const caption=el(controls,'span');
      const next=button(controls,'→',()=>moveKey(selected,keys.indexOf(selected)+1),null,'quickRight');
      const remove=button(controls,'Remove',()=>toggle(selected));
      prev.setAttribute('aria-label','Move left');next.setAttribute('aria-label','Move right');
      const list=el(card,'div','quickList');
      function resize(){
        columnOut.textContent=columns.value;
        sizeOut.textContent=size.value+' px';
        weightOut.textContent=['Light','Regular','Medium','Bold'][+weight.value];
        const row=quickGrid(example,keys.length,{columns:+columns.value,weight:+weight.value,size:+size.value,height:+height.value});
        readout.textContent=row+' px'+(row>+height.value?' (fit)':'');
        readout.title='Rows grow to fit the icon.';
      }
      function moveKey(k,to){
        const from=keys.indexOf(k);
        if(from<0||to<0||to>=keys.length||from===to)return;
        keys.splice(from,1);keys.splice(to,0,k);selected=k;draw();
      }


      const keys=quickKeys(),byKey=new Map(ungrouped.map(a=>[a.key,a]));
      const choices=data.filter(a=>!a.divider&&!a.parent&&!isOff(a)&&a.ids.some(k=>{
        const node=document.getElementById(k);
        return node?.localName==='menuitem'&&!node.hasAttribute('type')&&node.parentNode?.id==='tabContextMenu';
      }));
      const buttons=[];
      function draw(){
        resize();
        if(!keys.includes(selected))selected=keys[0];
        const index=keys.indexOf(selected);
        prev.disabled=index<=0;next.disabled=index<0||index===keys.length-1;remove.disabled=index<0;
        caption.textContent=byKey.get(selected)?.label||'Select a command';
        example.replaceChildren();
        if(!keys.length)el(example,'span','','Quick row off');
        keys.forEach((k,i)=>{
          const a=byKey.get(k),b=button(example,'',()=>{selected=k;draw();example.children[i].focus()},a?glyph(a):'close');
          b.classList.toggle('active',selected===k);b.draggable=true;
          b.ondragstart=e=>{dragKey=k;e.dataTransfer.setData('text/plain',k);e.dataTransfer.effectAllowed='move'};
          b.ondragover=e=>{if(dragKey){e.preventDefault();b.classList.add('over')}};
          b.ondragleave=()=>b.classList.remove('over');
          b.ondragend=()=>{dragKey=null;b.classList.remove('over')};
          b.ondrop=e=>{e.preventDefault();b.classList.remove('over');moveKey(dragKey,i);dragKey=null};
          b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){
            e.preventDefault();moveKey(k,i+(e.key==='ArrowLeft'?-1:1));example.querySelector('.active')?.focus();
          }};
          b.title=a?.label||k;b.setAttribute('aria-label',b.title);
          if(!choices.includes(a))b.style.opacity='.45';
        });
        for(const [b,k,out] of buttons){
          const i=keys.indexOf(k);
          b.classList.toggle('active',i>=0);b.setAttribute('aria-pressed',i>=0?'true':'false');
          out.textContent=i>=0?String(i+1):'+';
        }
      }
      function toggle(k){
        if(keys.includes(k))keys.splice(keys.indexOf(k),1);else{keys.push(k);selected=k}
        draw();
      }
      for(const a of choices){
        const b=button(list,'',()=>toggle(a.key),glyph(a),'quickPick');
        b.style.width='100%';el(b,'span','',a.label);buttons.push([b,a.key,el(b,'small')]);
      }
      draw();
      const bar=el(card,'footer');button(bar,'Clear',()=>{keys.length=0;draw()});el(bar,'span','space');
      button(bar,'Cancel',hideCard);button(bar,'Save',()=>{hideCard();edit({quickColumns:+columns.value,quickSize:+size.value,quickWeight:+weight.value,quickHeight:+height.value,quickRow:keys.join(',')||null});load()},null,'primary');
      list.querySelector('button')?.focus();
    }

    function confirmAction(title,message,caption,accept,cancel=hideCard){
      cardStart(title);el(card,'p','',message);
      const bar=el(card,'footer');el(bar,'span','space');
      const no=button(bar,'Cancel',cancel,null,'cancel');
      button(bar,caption,()=>{hideCard();accept()},null,'primary confirm');
      no.focus();
    }
    function askReset(){
      confirmAction('Reset order?','Reset the order of commands and separators in '+menus[id]+' to Zen’s default? Hidden items, icons and custom parents will be kept.','Reset order',()=>{
        edit({['order.'+id]:null});load();
      });
    }
    const localDate=date=>date.toLocaleString(undefined,{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
    const allowedSetting=k=>/^(?:rowHeight(?:\.[\w-]+)?|quickRow|quickHeight|quickSize|quickWeight|quickColumns|animate|animateOpen|animateSub|animateClose|motionExit|motionStyle|motionTime|motionAmount|enabled|clean|sort|icons|shortcut|lines|iconSize|iconWeight|(?:lines|hide|divider|order|parents|glyph|parent)\.[\w.:-]+)$/.test(k);
    function snapshot(){
      const out=Object.create(null);
      for(const k of prefs.getChildList(''))if(allowedSetting(k)&&prefs.prefHasUserValue(k))out[k]=current(k);
      return out;
    }
    function validateBackup(v){
      if(!v||v.format!=='zen-menu-studio/1'||typeof v.name!=='string'||!v.name.trim()||!Number.isFinite(v.time)||
         !v.settings||Array.isArray(v.settings)||typeof v.settings!=='object')throw Error('Invalid backup');
      for(const [k,val] of Object.entries(v.settings)){
        // Older backups can include the retired Quick row label toggle.
        if(k==='quickLabels'&&typeof val==='boolean'){delete v.settings[k];continue}
        if(!allowedSetting(k))throw Error('Unknown preference');
        if(k==='rowHeight'||k.startsWith('rowHeight.')){
          if(!Number.isInteger(val)||val<20||val>48||k!=='rowHeight'&&!roots.includes(k.slice(10)))throw Error('Invalid menu height');
        }else if(k.startsWith('glyph.')){
          if(!availableIcons.has(val))throw Error('Unsupported icon');
        }else if(k.startsWith('order.')||k.startsWith('parents.')){
          if(typeof val!=='string'||!Array.isArray(JSON.parse(val)))throw Error('Invalid layout');
        }else if(k==='quickRow'){
          if(typeof val!=='string'||new Set(val.split(',')).size!==val.split(',').length||val.split(',').some(key=>!items.some(a=>a.menu==='tabContextMenu'&&a.key===key)))throw Error('Invalid quick row');
        }else if(k==='quickSize'||k==='quickColumns'){
          const [min,max]=k==='quickSize'?[12,32]:[1,6];
          if(!Number.isInteger(val)||val<min||val>max)throw Error('Invalid quick row setting');
        }else if(k==='quickWeight'){
          if(!Number.isInteger(val)||val<0||val>3)throw Error('Invalid quick row thickness');
        }else if(k==='quickHeight'){
          if(!Number.isInteger(val)||val<28||val>60)throw Error('Invalid row height');
        }else if(k.startsWith('motion')){
          if(!Number.isInteger(val)||val<0||val>500)throw Error('Invalid motion');
        }else if(k==='iconSize'||k==='iconWeight'){
          if(!Number.isInteger(val)||val<0||val>100)throw Error('Invalid size');
        }else if(typeof val!=='boolean')throw Error('Invalid toggle');
      }
      return v;
    }
    async function showBackups(){
      const head=cardStart('Settings backups'),token=generation;
      button(head,'Close',hideCard);
      el(card,'p','','Saved in this Zen profile. Each backup includes all menus, icons, visibility, order and custom parents.');
      const form=el(card,'div','saveLine'),field=el(form,'input');
      field.value=localDate(new Date());field.maxLength=100;field.setAttribute('aria-label','Backup name');
      const status=el(card,'p','backupStatus','Loading backups…');status.setAttribute('role','status');
      const list=el(card,'section','savedBackups');
      const folder=PathUtils.join(PathUtils.profileDir,'menu-studio-backups');
      const create=button(form,'Save backup',save,null,'primary');
      create.disabled=true;
      field.onkeydown=e=>{if(e.key==='Enter'&&!create.disabled)save()};
      field.focus();field.select();
      function addBackup(v,first=false){
        const line=el(list,'div','savedLine'),desc=el(line,'section');
        el(desc,'strong','',v.name);el(desc,'small','',localDate(new Date(v.time)));
        button(line,'Restore',()=>confirmAction('Restore settings?','Apply “'+v.name+'” to every menu? You can undo the restore in this window.','Restore',()=>{
          const changes=Object.fromEntries(Object.keys(snapshot()).map(k=>[k,null]));
          Object.assign(changes,v.settings);
          edit(changes);load();
        },showBackups),null,'restore');
        if(first)list.prepend(line);
      }
      async function save(){
        if(create.disabled)return;
        const now=new Date(),entry={format:'zen-menu-studio/1',name:field.value.trim()||localDate(now),time:now.getTime(),settings:snapshot()};
        create.disabled=true;
        try{
          validateBackup(entry);
          const file=PathUtils.join(folder,'studio-'+window.crypto.randomUUID()+'.json');
          await IOUtils.writeJSON(file,entry,{tmpPath:file+'.tmp'});
          if(token!==generation)return;
          addBackup(entry,true);list.scrollTop=0;
          field.value=localDate(new Date());status.textContent='Saved “'+entry.name+'”.';
        }catch(err){if(token===generation)status.textContent='Could not save this backup. '+err.message}
        finally{create.disabled=false}
      }
      try{
        await IOUtils.makeDirectory(folder,{ignoreExisting:true});
        const entries=[];let skipped=0;
        for(const path of await IOUtils.getChildren(folder)){
          if(token!==generation)return;
          if(!/^studio-[a-f0-9-]+\.json$/.test(PathUtils.filename(path)))continue;
          try{entries.push(validateBackup(await IOUtils.readJSON(path)))}catch{skipped++}
        }
        if(token!==generation)return;
        entries.sort((a,b)=>b.time-a.time).forEach(v=>addBackup(v));
        status.textContent=skipped?skipped+' unreadable backup(s) skipped.':entries.length?'Newest first':'No backups yet.';
        create.disabled=false;
      }catch(err){status.textContent='Could not open the backup folder. '+err.message}
    }

    add(shadow,'style',`
      .actions{gap:5px}.actions button,header button:not(.primary),.backupCard button:not(.primary),.adjust button{
        background:color-mix(in srgb,var(--ink) 6%,var(--base));border:1px solid var(--line);color:var(--ink);border-radius:7px}
      .actions button:hover,header button:not(.primary):hover,.backupCard button:not(.primary):hover,.adjust button:hover{background:var(--tint)}
      .actions button:disabled{opacity:.55}
      .actions .shift{background:var(--tint)}
      .row .visibility,.row .parentEdit{padding:1px 7px;border-radius:5px;font-size:11px;line-height:16px;font-weight:500}
      .row .visibility{background:var(--hover);color:var(--muted);min-width:43px;justify-content:center}
      .row .visibility:hover,.row.off .visibility{color:var(--legible,var(--strong));background:var(--tint)}
      .row .visibility:hover{box-shadow:inset 0 0 0 1px var(--accent)}
      .row.off{cursor:default}.row.off label span,.row.off i,.row.off .iconFocus i{opacity:.85}
      .row.separator{height:20px}.row.separator .visibility{font-size:10.5px;line-height:14px}
      .row .separatorName{color:var(--muted)}
      .hiddenHeading{display:flex;align-items:center;gap:8px;grid-column:1/-1;border-top:1px solid var(--line);margin:14px 4px 8px;padding-top:12px}
      .hiddenHeading span{font-size:12px;color:var(--muted)}
      .menuColumn:empty{display:none}
      .backupCard{width:min(500px,92vw);padding:18px;display:flex;flex-direction:column;gap:14px}
      .backupCard p{margin:0;line-height:1.5;overflow-wrap:anywhere}
      .backupCard header,.backupCard footer{padding:0;gap:8px;border:0;top:0}
      .backupCard .saveLine,.savedLine{display:flex;align-items:center;gap:10px}
      .backupCard input,.iconCategory{font:inherit;color:inherit;background:var(--soft);border:1px solid var(--line);padding:9px;border-radius:8px;min-width:0;flex:1}
      .savedBackups{display:block;overflow:auto;max-height:42vh}
      .savedLine{padding:10px 0;border-top:1px solid var(--line)}
      .savedLine section{flex:1;overflow-wrap:anywhere;gap:3px}
      .savedLine small,.backupStatus{color:var(--muted);font-size:12px}
      .choices .iconCategory{width:100%;margin:7px 0 0}
      .choices .iconCategory option{color:CanvasText;background:Canvas}
      @media(max-height:820px) and (min-width:761px){.row.separator{height:18px}.row{height:21px}}
      @media(max-width:800px){header{flex-wrap:wrap}.actions button{padding:5px}.row{gap:4px}}
    `);

    const chosen=new Set();
    let anchor=null;
    const canSort=()=>flag('enabled',true)&&flag('sort',true);
    const locked=a=>!a.divider&&fixed.has(a.ids[0]);
    const edit=values=>commit(id,values);
    function readLayout(){
      const order=canSort()?saved(id):[];
      if(id===APP){
        placeLauncher();
        data=ranked(appRows(),order,a=>a.key);
        ungrouped=data;parents=[];
        nav[roots.indexOf(APP)].querySelector('small').textContent=data.filter(a=>!a.divider).length;
        return;
      }
      const {sequence}=layout(document.getElementById(id),order,true);
      const unique=new Map();
      for(const a of [...sequence,...items.filter(a=>a.menu===id)])unique.set(a.key,a);
      data=[...unique.values()];
      if(order.length)data=ranked(data,order,a=>a.key);
      ungrouped=data;
      parents=parentsFor(id);
      const owner=new Map(),seen=new Set();
      for(const p of parents)for(const k of p.members)owner.set(k,p);
      data=[];
      for(const a of ungrouped){
        const p=owner.get(a.key);
        if(!p){data.push(a);continue}
        if(seen.has(p.key))continue;
        seen.add(p.key);
        const children=ranked(ungrouped.filter(child=>owner.get(child.key)===p),p.members,c=>c.key);
        data.push({...parentItem(p),children,group:'Custom parent '+children.map(c=>c.label).join(' ')});
      }
    }
    function load(){
      nav.forEach((b,i)=>b.classList.toggle('selected',roots[i]===id));
      groupButton.hidden=id===APP;
      hint.textContent=id===APP?'Drag to reorder. Account and Zoom move as whole rows. Ctrl + Alt + Shift + M opens Studio if you hide its shortcut.':'Click an icon to change it. Ctrl-click rows or separators to select, Shift-click for a range. Drag or use Alt + Up / Down.';
      quickButton.hidden=id!=='tabContextMenu';
      heading.textContent=names[roots.indexOf(id)];
      find.value='';find.placeholder='Find in '+heading.textContent;
      chosen.clear();anchor=null;
      readLayout();sync();render();grid.scrollTop=0;
    }
    function updateCount(){
      const commands=data.filter(a=>!a.divider);
      count.textContent=chosen.size?chosen.size+' selected':commands.filter(a=>!flag(a.key)).length+' of '+commands.length+' shown';
      groupButton.disabled=!data.some(canNest);
      for(const b of [up,down,clear])b.hidden=!chosen.size;
    }
    function preview(){
      sample.replaceChildren();
      const enabled=flag('enabled',true);
      const h=enabled&&effectiveHeight(id);
      sample.classList.toggle('sized',!!h);
      sample.style.setProperty('--ms-preview-height',(h||30)+'px');
      const linesOff=enabled&&(all.checked||here.checked);
      const quick=enabled&&id==='tabContextMenu'?quickKeys().map(k=>data.find(a=>a.key===k&&!isOff(a))).filter(Boolean):[];
      if(quick.length){
        const strip=el(sample,'div','quickSample');quickGrid(strip,quick.length);
        for(const a of quick){const col=el(strip,'div');icon(col,glyph(a));col.title=a.label;col.setAttribute('aria-label',a.label)}
      }
      let pending=false,shown=quick.length;
      for(const a of data){
        if(a.divider){
          if(!enabled||!flag(dividerPref(id,a)))pending=true;
          continue;
        }
        if(a.parent&&!a.children.some(n=>!n.divider&&(!enabled||!flag(n.key))))continue;
        if(quick.includes(a)||(enabled&&flag(a.key)))continue;
        if(shown&&pending&&!linesOff)el(sample,'hr');
        pending=false;shown++;
        if(a.parent){
          const details=el(sample,'details','nested');
          icon(el(details,'summary','',a.label),glyph(a));
          let line=false,has=false;
          for(const child of a.children){
            if(child.divider){if(!enabled||!flag(dividerPref(id,child)))line=true;continue}
            if(enabled&&flag(child.key))continue;
            if(line&&has&&!linesOff)el(details,'hr');
            line=false;has=true;icon(el(details,'div','',child.label),glyph(child));
          }
        }else icon(el(sample,'div','',a.label),glyph(a));
      }
      if(!shown)el(sample,'div','','All actions hidden');
      el(sample,'p','empty','Zen shows only the actions available in the current context.');
      main.inert=true;overlay.hidden=false;dialog.scrollTop=0;back.focus();if(enabled&&flag("animate")&&flag("animateOpen",true))play(dialog,motion());
    }
    function historyStep(redo){
      const src=redo?future:past,dst=redo?past:future;
      const entry=src.pop();if(!entry)return;
      for(const c of entry.changes)write(c.key,redo?c.next:c.old);
      dst.push(entry);
      const scroll=id===entry.menu?grid.scrollTop:0;
      id=entry.menu;load();grid.scrollTop=scroll;
    }
    function sync(){
      all.checked=flag('lines');here.checked=flag('lines.'+id);here.disabled=all.checked;
      custom.checked=flag('sort',true);enabledBox.checked=flag('enabled',true);
      const h=effectiveHeight(id);
      heights.textContent=h?'Row height · '+h+' px':'Row height';
      iconToggle.checked=flag('icons');
      undo.disabled=!past.length;redo.disabled=!future.length;
      size.value=iconSize();weight.value=iconWeight();
      paintIcons();
    }
    function paintIcons(){
      const px=Number(size.value),wt=Number(weight.value);
      sizeOut.textContent=px+' px';weightOut.textContent=['Light','Regular','Medium','Bold'][wt];
      host.style.setProperty('--ms-size',px+'px');
      host.style.setProperty('--ms-weight',wt===1?'none':'url("#ms-weight-'+wt+'")');
    }
    panel.sync=sync;
    panel.historyKey=e=>{
      if(!modal.hidden||!manager.hidden||!picker.hidden||!overlay.hidden||!(e.ctrlKey||e.metaKey)||e.altKey)return false;
      if(shadow.activeElement===find&&find.value)return false;
      if(!['KeyZ','KeyY'].includes(e.code))return false;
      e.preventDefault();e.stopPropagation();
      historyStep(e.code==='KeyY'||e.shiftKey);return true;
    };
    function paintSelection(){
      for(const row of grid.querySelectorAll('.row')){
        const selected=chosen.has(row.dataset.key);
        row.classList.toggle('picked',selected);
        row.setAttribute('aria-selected',String(selected));
      }
      updateCount();
    }
    function pick(a,e={}){
      if(locked(a)||!canSort()||find.value.trim())return;
      const toggle=e.ctrlKey||e.metaKey;
      if(!toggle)chosen.clear();
      if(e.shiftKey&&anchor&&data.includes(anchor)){
        const x=data.indexOf(anchor),y=data.indexOf(a);
        for(const n of data.slice(Math.min(x,y),Math.max(x,y)+1))if(!immovable(n))chosen.add(n.key);
      }else{
        if(toggle&&chosen.has(a.key))chosen.delete(a.key);else chosen.add(a.key);
        anchor=a;
      }
      paintSelection();
    }
    function clearChoice(){chosen.clear();anchor=null;paintSelection()}
    function move(target,after){
      if(!canSort()||!chosen.size||find.value.trim()||!target||locked(target)||chosen.has(target.key))return;
      const picked=data.filter(a=>chosen.has(a.key));
      const rest=data.filter(a=>!immovable(a)&&!chosen.has(a.key));
      const at=rest.indexOf(target);
      if(at<0)return;
      rest.splice(at+Number(after),0,...picked);
      let i=0;
      const ordered=data.map(a=>immovable(a)?a:rest[i++]);
      if(ordered.every((a,i)=>data[i]===a))return;
      const markers=new Set(saved(id).filter(k=>k.startsWith('show.sep.')));
      for(const a of picked)if(a.divider)markers.add('show.'+a.key);
      edit({['order.'+id]:JSON.stringify([...ordered.flatMap(a=>a.parent?a.members:[a.key]),...markers])});
      readLayout();anchor=data.find(a=>chosen.has(a.key));render();
      grid.querySelector('.picked')?.focus({preventScroll:true});
      const pickedRows=grid.querySelectorAll('.picked');
      pickedRows[after?pickedRows.length-1:0]?.scrollIntoView({block:'nearest'});
    }
    function step(dir){
      const list=data.filter(a=>!immovable(a));
      const selected=list.filter(a=>chosen.has(a.key));
      if(!selected.length)return;
      const edge=dir<0?selected[0]:selected[selected.length-1];
      move(list[list.indexOf(edge)+dir],dir>0);
    }
    const visibilityKey=a=>a.divider?dividerPref(id,a):a.key;
    const isOff=a=>flag(visibilityKey(a));
    const immovable=a=>locked(a)||isOff(a);
    function render(){
      updateCount();drag=null;
      const q=find.value.trim().toLowerCase();
      const matches=data.filter(a=>(a.label+' '+a.group).toLowerCase().includes(q));
      const scroll=grid.scrollTop;grid.replaceChildren();
      if(!matches.length){el(grid,'div','empty','No matching actions');return}
      const hidden=matches.filter(isOff),shown=matches.filter(a=>!isOff(a));
      const height=a=>a.divider?0.8:1;
      let position=0;
      function sectionRows(arr,off){
        if(!arr.length)return;
        if(off){
          const bar=el(grid,'div','hiddenHeading');
          el(bar,'strong','','Hidden Menus');el(bar,'span','',String(arr.length));
        }
        const half=arr.reduce((sum,a)=>sum+height(a),0)/2;
        let cut=0,total=0;
        while(cut<arr.length&&total<half)total+=height(arr[cut++]);
        for(const part of [arr.slice(0,cut),arr.slice(cut)]){
          const col=el(grid,'div','menuColumn');col.style.minWidth='0';
          for(const a of part){
            const row=el(col,'div','row'+(off?' off':''));
            row.dataset.key=a.key;
            row.draggable=!off&&canSort()&&!q&&!locked(a);
            row.title=a.label+(off?' (hidden)':locked(a)?' (visibility only)':q?' (clear search to reorder)':!canSort()?' (enable custom order to move)':' - Ctrl-click to add, Shift-click for range, Alt + Up / Down to move');
            row.setAttribute('aria-label',a.label);
            const num=el(row,'small','position',a.divider||off?'':String(++position));
            num.setAttribute('aria-hidden','true');
            const grip=el(row,'div','grip');
            if(!row.draggable)grip.style.visibility='hidden';
            if(a.divider){
              row.classList.add('separator');
              row.classList.toggle('muted',all.checked||here.checked||off);
              if(off)el(row,'small','separatorName',a.label);
              el(row,'div','rule');
            }else{
              const change=button(row,'',e=>{e.stopPropagation();openPicker(a)},glyph(a),'iconFocus');
              change.title='Change icon for '+a.label;change.setAttribute('aria-label',change.title);
              if(a.combined){change.disabled=true;change.title='Zen manages the icons in this row';change.setAttribute('aria-label',change.title)}
              const lab=el(row,'label');el(lab,'span','',a.label);
              const index=id==='tabContextMenu'?quickKeys().indexOf(a.key):-1;
              if(index>=0&&!off)el(row,'small','quickIndex','Quick '+(index+1));
              if(a.parent){
                const manage=button(row,'Edit',e=>{e.stopPropagation();showParent(a)},null,'parentEdit');
                manage.title='Edit '+a.label+' ('+a.children.length+' entries)';
              }
            }
            const toggle=button(row,off?'Show':'Hide',e=>{
              e.stopPropagation();
              edit({[visibilityKey(a)]:off?null:true});
              chosen.delete(a.key);anchor=null;render();
            },null,'visibility');
            toggle.setAttribute('aria-label',(off?'Show ':'Hide ')+a.label);
            toggle.title=a.divider&&(all.checked||here.checked)?'Your individual choice applies when the separator override is off.':toggle.getAttribute('aria-label');
            if(!row.draggable)continue;

          if(!row.draggable)continue;
          row.tabIndex=0;
          row.onclick=e=>{
            if(e.target.closest?.('button,input'))return;
            e.preventDefault();pick(a,e);row.focus({preventScroll:true});
          };
          row.onkeydown=e=>{
            if(e.code==='Space'&&e.target===row){e.preventDefault();pick(a,e);return}
            if(!e.altKey||!['ArrowUp','ArrowDown'].includes(e.key))return;
            e.preventDefault();e.stopPropagation();
            if(!chosen.has(a.key))pick(a);
            step(e.key==='ArrowDown'?1:-1);
          };
          row.ondragstart=e=>{
            if(!chosen.has(a.key))pick(a);
            drag=a;e.dataTransfer.setData('application/x-menu-studio',a.key);e.dataTransfer.effectAllowed='move';
          };
          const lower=e=>e.clientY>row.getBoundingClientRect().top+row.getBoundingClientRect().height/2;
          row.ondragover=e=>{
            if(!drag||chosen.has(a.key))return;
            e.preventDefault();row.classList.toggle('over',!lower(e));row.classList.toggle('under',lower(e));
          };
          row.ondragleave=()=>row.classList.remove('over','under');
          row.ondragend=()=>{drag=null;for(const r of grid.querySelectorAll('.over,.under'))r.classList.remove('over','under')};
          row.ondrop=e=>{
            if(!drag)return;
            e.preventDefault();row.classList.remove('over','under');move(a,lower(e));drag=null;
          };
        }
      }
      }
      sectionRows(shown,false);
      sectionRows(hidden,true);
      paintSelection();grid.scrollTop=scroll;
    }
    find.oninput=()=>{clearChoice();render();grid.scrollTop=0};
    load();find.focus();
  }


  function keydown(e){
    if(panel?.historyKey?.(e))return;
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
    for(const type of motionEvents)window.removeEventListener(type,animatePopup,true);
    for(const n of closingMenus.keys())clearClose(n);
    disposed=true;clearApp();appSheet.remove();launcher?.remove();filters.remove();
    window.removeEventListener('popupshowing',appPanel);
    window.removeEventListener('popupshown',appPanel);
    close();for(const root of active.keys())restore(root);
    for(const type of events)window.removeEventListener(type,popup);
    window.removeEventListener('keydown',keydown,true);
    window.removeEventListener('unload',destroy);
    prefs.removeObserver('',refresh);sheet.remove();iconSheet.remove();delete window.MenuStudio;
  }
  window.MenuStudio={open,close,destroy};
  window.addEventListener('unload',destroy,{once:true});
})();

