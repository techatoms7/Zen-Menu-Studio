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
          ]
        },
        {
          "key": "hide.context_reloadTab",
          "label": "Reload",
          "ids": [
            "context_reloadTab",
            "context_reloadSelectedTabs"
          ]
        },
        {
          "key": "hide.context_playTab",
          "label": "Play",
          "ids": [
            "context_playTab",
            "context_playSelectedTabs"
          ]
        },
        {
          "key": "hide.context_toggleMuteTab",
          "label": "Mute or unmute",
          "ids": [
            "context_toggleMuteTab",
            "context_toggleMuteSelectedTabs"
          ]
        },
        {
          "key": "hide.context_pinTab",
          "label": "Pin",
          "ids": [
            "context_pinTab",
            "context_pinSelectedTabs"
          ]
        },
        {
          "key": "hide.context_unpinTab",
          "label": "Unpin",
          "ids": [
            "context_unpinTab",
            "context_unpinSelectedTabs"
          ]
        },
        {
          "key": "hide.context_unloadTab",
          "label": "Unload",
          "ids": [
            "context_unloadTab"
          ]
        },
        {
          "key": "hide.context_duplicateTab",
          "label": "Duplicate",
          "ids": [
            "context_duplicateTab",
            "context_duplicateTabs"
          ]
        },
        {
          "key": "hide.context_bookmarkTab",
          "label": "Bookmark",
          "ids": [
            "context_bookmarkTab",
            "context_bookmarkSelectedTabs"
          ]
        },
        {
          "key": "hide.context_selectAllTabs",
          "label": "Select all tabs",
          "ids": [
            "context_selectAllTabs"
          ]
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
          ]
        },
        {
          "key": "hide.context_zen-remove-essential",
          "label": "Remove from Essentials",
          "ids": [
            "context_zen-remove-essential"
          ]
        },
        {
          "key": "hide.context_zen-edit-tab-title",
          "label": "Rename tab",
          "ids": [
            "context_zen-edit-tab-title"
          ]
        },
        {
          "key": "hide.context_zen-edit-tab-icon",
          "label": "Change icon",
          "ids": [
            "context_zen-edit-tab-icon"
          ]
        },
        {
          "key": "hide.context_zen-edit-pinned-page",
          "label": "Edit pinned page submenu",
          "ids": [
            "context_zen-edit-pinned-page"
          ]
        },
        {
          "key": "hide.context_zen-replace-pinned-url-with-current",
          "label": "Replace pinned URL with current URL",
          "ids": [
            "context_zen-replace-pinned-url-with-current"
          ]
        },
        {
          "key": "hide.context_zen-edit-pinned-url",
          "label": "Edit pinned URL",
          "ids": [
            "context_zen-edit-pinned-url"
          ]
        },
        {
          "key": "hide.context_zen-reset-pinned-tab",
          "label": "Reset pinned tab",
          "ids": [
            "context_zen-reset-pinned-tab"
          ]
        },
        {
          "key": "hide.context_zen-add-domain-to-routing",
          "label": "Add domain to routing",
          "ids": [
            "context_zen-add-domain-to-routing"
          ]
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
          ]
        },
        {
          "key": "hide.context_zenSplitTabs",
          "label": "Split tabs",
          "ids": [
            "context_zenSplitTabs"
          ]
        },
        {
          "key": "hide.context_zenShareSplitView",
          "label": "Share split view",
          "ids": [
            "context_zenShareSplitView"
          ]
        },
        {
          "key": "hide.context_moveTabToSplitView",
          "label": "Move to split view",
          "ids": [
            "context_moveTabToSplitView"
          ]
        },
        {
          "key": "hide.context_separateSplitView",
          "label": "Separate split view",
          "ids": [
            "context_separateSplitView"
          ]
        },
        {
          "key": "hide.context_reverseSplitView",
          "label": "Reverse split view",
          "ids": [
            "context_reverseSplitView"
          ]
        },
        {
          "key": "hide.context_moveTabToNewGroup",
          "label": "Move to new group",
          "ids": [
            "context_moveTabToNewGroup",
            "context_moveSplitViewToNewGroup"
          ]
        },
        {
          "key": "hide.context_moveTabToGroup",
          "label": "Move to group",
          "ids": [
            "context_moveTabToGroup"
          ]
        },
        {
          "key": "hide.context_addTabToGroup",
          "label": "Add to group",
          "ids": [
            "context_addTabToGroup"
          ]
        },
        {
          "key": "hide.context_ungroupTab",
          "label": "Remove from group",
          "ids": [
            "context_ungroupTab",
            "context_ungroupSplitView"
          ]
        },
        {
          "key": "hide.context_moveTabOptions",
          "label": "Move tab submenu",
          "ids": [
            "context_moveTabOptions"
          ]
        },
        {
          "key": "hide.context_reopenInContainer",
          "label": "Reopen in container",
          "ids": [
            "context_reopenInContainer"
          ]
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
          ]
        },
        {
          "key": "hide.context_sendTabToDevice",
          "label": "Send to device",
          "ids": [
            "context_sendTabToDevice"
          ]
        },
        {
          "key": "hide.context_addNote",
          "label": "Add note",
          "ids": [
            "context_addNote"
          ]
        },
        {
          "key": "hide.context_editNote",
          "label": "Edit note",
          "ids": [
            "context_editNote"
          ]
        },
        {
          "key": "hide.context_askChat",
          "label": "Ask chatbot",
          "ids": [
            "context_askChat"
          ]
        },
        {
          "key": "hide.context_askChatSummarize",
          "label": "Summarize",
          "ids": [
            "context_askChatSummarize"
          ]
        },
        {
          "key": "hide.context_createAITab",
          "label": "Create AI tab",
          "ids": [
            "context_createAITab"
          ]
        },
        {
          "key": "hide.context_fullscreenAutohide",
          "label": "Auto-hide toolbars",
          "ids": [
            "context_fullscreenAutohide"
          ]
        },
        {
          "key": "hide.context_fullscreenExit",
          "label": "Exit full screen",
          "ids": [
            "context_fullscreenExit"
          ]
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
          ]
        },
        {
          "key": "hide.context_closeDuplicateTabs",
          "label": "Close duplicate tabs",
          "ids": [
            "context_closeDuplicateTabs"
          ]
        },
        {
          "key": "hide.context_closeTabOptions",
          "label": "Close multiple tabs submenu",
          "ids": [
            "context_closeTabOptions"
          ]
        },
        {
          "key": "hide.context_undoCloseTab",
          "label": "Reopen closed tab",
          "ids": [
            "context_undoCloseTab"
          ]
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
          ]
        },
        {
          "key": "hide.context_moveToEnd",
          "label": "Move to end",
          "ids": [
            "context_moveToEnd"
          ]
        },
        {
          "key": "hide.context_openTabInWindow",
          "label": "Move to new window",
          "ids": [
            "context_openTabInWindow"
          ]
        },
        {
          "key": "hide.context_openTabInMiniWindow",
          "label": "Open in mini window",
          "ids": [
            "context_openTabInMiniWindow"
          ]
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
          ]
        },
        {
          "key": "hide.context_closeTabsToTheEnd",
          "label": "Close tabs after",
          "ids": [
            "context_closeTabsToTheEnd"
          ]
        },
        {
          "key": "hide.context_closeOtherTabs",
          "label": "Close other tabs",
          "ids": [
            "context_closeOtherTabs"
          ]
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
          ]
        },
        {
          "key": "hide.context_zenFolderRename",
          "label": "Rename",
          "ids": [
            "context_zenFolderRename"
          ]
        },
        {
          "key": "hide.context_zenFolderChangeIcon",
          "label": "Change icon",
          "ids": [
            "context_zenFolderChangeIcon"
          ]
        },
        {
          "key": "hide.context_zenFolderUnloadAll",
          "label": "Unload all tabs",
          "ids": [
            "context_zenFolderUnloadAll"
          ]
        },
        {
          "key": "hide.context_zenFolderNewSubfolder",
          "label": "New subfolder",
          "ids": [
            "context_zenFolderNewSubfolder"
          ]
        },
        {
          "key": "hide.context_zenChangeFolderSpace",
          "label": "Move to workspace",
          "ids": [
            "context_zenChangeFolderSpace"
          ]
        },
        {
          "key": "hide.context_zenFolderToSpace",
          "label": "Convert to workspace",
          "ids": [
            "context_zenFolderToSpace"
          ]
        },
        {
          "key": "hide.context_zenShareFolder",
          "label": "Share folder",
          "ids": [
            "context_zenShareFolder"
          ]
        },
        {
          "key": "hide.context_zenFolderUnpack",
          "label": "Unpack folder",
          "ids": [
            "context_zenFolderUnpack"
          ]
        },
        {
          "key": "hide.context_zenFolderDelete",
          "label": "Delete folder",
          "ids": [
            "context_zenFolderDelete"
          ]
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
          ]
        },
        {
          "key": "hide.context_zenEditWorkspaceIcon",
          "label": "Change icon",
          "ids": [
            "context_zenEditWorkspaceIcon"
          ]
        },
        {
          "key": "hide.context_zenChangeWorkspaceTheme",
          "label": "Change theme",
          "ids": [
            "context_zenChangeWorkspaceTheme"
          ]
        },
        {
          "key": "hide.context_zenWorkspacesOpenInContainerTab",
          "label": "Open in container",
          "ids": [
            "context_zenWorkspacesOpenInContainerTab"
          ]
        },
        {
          "key": "hide.context_zenManageWorkspaces",
          "label": "Manage workspaces",
          "ids": [
            "context_zenManageWorkspaces"
          ]
        },
        {
          "key": "hide.context_zenUnloadWorkspace",
          "label": "Unload workspace",
          "ids": [
            "context_zenUnloadWorkspace"
          ]
        },
        {
          "key": "hide.context_zenUnloadAllOtherWorkspace",
          "label": "Unload other workspaces",
          "ids": [
            "context_zenUnloadAllOtherWorkspace"
          ]
        },
        {
          "key": "hide.context_zenSpaceLock",
          "label": "Space lock",
          "ids": [
            "context_zenSpaceLock"
          ]
        },
        {
          "key": "hide.zen-panel-ui-workspaces-create",
          "label": "New workspace",
          "ids": [
            "zen-panel-ui-workspaces-create"
          ]
        },
        {
          "key": "hide.context_zenShareWorkspace",
          "label": "Share workspace",
          "ids": [
            "context_zenShareWorkspace"
          ]
        },
        {
          "key": "hide.context_zenDeleteWorkspace",
          "label": "Delete workspace",
          "ids": [
            "context_zenDeleteWorkspace"
          ]
        },
        {
          "key": "hide.context_zenSpaceRoutingSettings",
          "label": "Routing settings",
          "ids": [
            "context_zenSpaceRoutingSettings"
          ]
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
          ]
        },
        {
          "key": "hide.context-back",
          "label": "Back",
          "ids": [
            "context-back"
          ]
        },
        {
          "key": "hide.context-forward",
          "label": "Forward",
          "ids": [
            "context-forward"
          ]
        },
        {
          "key": "hide.context-reload",
          "label": "Reload",
          "ids": [
            "context-reload"
          ]
        },
        {
          "key": "hide.context-stop",
          "label": "Stop",
          "ids": [
            "context-stop"
          ]
        },
        {
          "key": "hide.context-bookmarkpage",
          "label": "Bookmark page",
          "ids": [
            "context-bookmarkpage"
          ]
        },
        {
          "key": "hide.context-savepage",
          "label": "Save page as",
          "ids": [
            "context-savepage"
          ]
        },
        {
          "key": "hide.context-take-screenshot",
          "label": "Take screenshot",
          "ids": [
            "context-take-screenshot"
          ]
        },
        {
          "key": "hide.context-use-mini-window",
          "label": "Open in mini window",
          "ids": [
            "context-use-mini-window"
          ]
        },
        {
          "key": "hide.context-sendpagetodevice",
          "label": "Send page to device",
          "ids": [
            "context-sendpagetodevice"
          ]
        },
        {
          "key": "hide.frame",
          "label": "This frame submenu",
          "ids": [
            "frame"
          ]
        },
        {
          "key": "hide.context-bidi-page-direction-toggle",
          "label": "Switch page direction",
          "ids": [
            "context-bidi-page-direction-toggle"
          ]
        },
        {
          "key": "hide.context-viewsource",
          "label": "View page source",
          "ids": [
            "context-viewsource"
          ]
        },
        {
          "key": "hide.context-inspect-a11y",
          "label": "Inspect accessibility properties",
          "ids": [
            "context-inspect-a11y"
          ]
        },
        {
          "key": "hide.context-inspect",
          "label": "Inspect",
          "ids": [
            "context-inspect"
          ]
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
          ]
        },
        {
          "key": "hide.context-zenSplitLink",
          "label": "Split link in new tab",
          "ids": [
            "context-zenSplitLink"
          ]
        },
        {
          "key": "hide.context-openlinkincurrent",
          "label": "Open in current tab",
          "ids": [
            "context-openlinkincurrent"
          ]
        },
        {
          "key": "hide.context-openlinkintab",
          "label": "Open in new tab",
          "ids": [
            "context-openlinkintab"
          ]
        },
        {
          "key": "hide.context-openlinkinsplitview",
          "label": "Open in split view",
          "ids": [
            "context-openlinkinsplitview"
          ]
        },
        {
          "key": "hide.context-openlinkincontainertab",
          "label": "Open in container tab",
          "ids": [
            "context-openlinkincontainertab"
          ]
        },
        {
          "key": "hide.context-openlinkinusercontext-menu",
          "label": "Container submenu",
          "ids": [
            "context-openlinkinusercontext-menu"
          ]
        },
        {
          "key": "hide.context-openlink",
          "label": "Open in new window",
          "ids": [
            "context-openlink"
          ]
        },
        {
          "key": "hide.context-openlinkprivate",
          "label": "Open in private window",
          "ids": [
            "context-openlinkprivate"
          ]
        },
        {
          "key": "hide.context-openlinksmartwindow",
          "label": "Open in Smart Window",
          "ids": [
            "context-openlinksmartwindow"
          ]
        },
        {
          "key": "hide.context-previewlink",
          "label": "Preview link",
          "ids": [
            "context-previewlink"
          ]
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
          ]
        },
        {
          "key": "hide.context-savelink",
          "label": "Save link as",
          "ids": [
            "context-savelink"
          ]
        },
        {
          "key": "hide.context-copylink",
          "label": "Copy link",
          "ids": [
            "context-copylink"
          ]
        },
        {
          "key": "hide.context-stripOnShareLink",
          "label": "Copy clean link",
          "ids": [
            "context-stripOnShareLink"
          ]
        },
        {
          "key": "hide.context-copyemail",
          "label": "Copy email address",
          "ids": [
            "context-copyemail"
          ]
        },
        {
          "key": "hide.context-copyphone",
          "label": "Copy phone number",
          "ids": [
            "context-copyphone"
          ]
        },
        {
          "key": "hide.context-sendlinktodevice",
          "label": "Send link to device",
          "ids": [
            "context-sendlinktodevice"
          ]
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
          ]
        },
        {
          "key": "hide.context-searchselect-private",
          "label": "Search privately",
          "ids": [
            "context-searchselect-private"
          ]
        },
        {
          "key": "hide.context-translate-selection",
          "label": "Translate selection",
          "ids": [
            "context-translate-selection"
          ]
        },
        {
          "key": "hide.context-print-selection",
          "label": "Print selection",
          "ids": [
            "context-print-selection"
          ]
        },
        {
          "key": "hide.context-copy-link-to-highlight",
          "label": "Copy link to highlight",
          "ids": [
            "context-copy-link-to-highlight"
          ]
        },
        {
          "key": "hide.context-copy-clean-link-to-highlight",
          "label": "Copy clean link to highlight",
          "ids": [
            "context-copy-clean-link-to-highlight"
          ]
        },
        {
          "key": "hide.context-remove-highlight",
          "label": "Remove highlight",
          "ids": [
            "context-remove-highlight"
          ]
        },
        {
          "key": "hide.context-turn-on-highlight-menu",
          "label": "Enable highlight menu",
          "ids": [
            "context-turn-on-highlight-menu"
          ]
        },
        {
          "key": "hide.context-viewpartialsource-selection",
          "label": "View selection source",
          "ids": [
            "context-viewpartialsource-selection"
          ]
        },
        {
          "key": "hide.context-ask-chat",
          "label": "Ask chatbot",
          "ids": [
            "context-ask-chat"
          ]
        },
        {
          "key": "hide.context-create-aitab",
          "label": "Create AI tab",
          "ids": [
            "context-create-aitab"
          ]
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
          ]
        },
        {
          "key": "hide.context-redo",
          "label": "Redo",
          "ids": [
            "context-redo"
          ]
        },
        {
          "key": "hide.context-cut",
          "label": "Cut",
          "ids": [
            "context-cut"
          ]
        },
        {
          "key": "hide.context-copy",
          "label": "Copy",
          "ids": [
            "context-copy"
          ]
        },
        {
          "key": "hide.context-paste",
          "label": "Paste",
          "ids": [
            "context-paste"
          ]
        },
        {
          "key": "hide.context-paste-no-formatting",
          "label": "Paste without formatting",
          "ids": [
            "context-paste-no-formatting"
          ]
        },
        {
          "key": "hide.context-delete",
          "label": "Delete",
          "ids": [
            "context-delete"
          ]
        },
        {
          "key": "hide.context-selectall",
          "label": "Select all",
          "ids": [
            "context-selectall"
          ]
        },
        {
          "key": "hide.context-add-engine",
          "label": "Add search engine",
          "ids": [
            "context-add-engine"
          ]
        },
        {
          "key": "hide.context-bidi-text-direction-toggle",
          "label": "Switch text direction",
          "ids": [
            "context-bidi-text-direction-toggle"
          ]
        },
        {
          "key": "hide.spell-check-enabled",
          "label": "Check spelling",
          "ids": [
            "spell-check-enabled"
          ]
        },
        {
          "key": "hide.spell-add-to-dictionary",
          "label": "Add to dictionary",
          "ids": [
            "spell-add-to-dictionary"
          ]
        },
        {
          "key": "hide.spell-undo-add-to-dictionary",
          "label": "Undo dictionary addition",
          "ids": [
            "spell-undo-add-to-dictionary"
          ]
        },
        {
          "key": "hide.spell-dictionaries",
          "label": "Languages",
          "ids": [
            "spell-dictionaries"
          ]
        },
        {
          "key": "hide.spell-add-dictionaries-main",
          "label": "Add dictionaries",
          "ids": [
            "spell-add-dictionaries-main"
          ]
        },
        {
          "key": "hide.spell-no-suggestions",
          "label": "No spelling suggestions",
          "ids": [
            "spell-no-suggestions"
          ]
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
          ]
        },
        {
          "key": "hide.fill-login-generated-password",
          "label": "Generate password",
          "ids": [
            "fill-login-generated-password"
          ]
        },
        {
          "key": "hide.use-relay-mask",
          "label": "Use email mask",
          "ids": [
            "use-relay-mask"
          ]
        },
        {
          "key": "hide.manage-saved-logins",
          "label": "Manage saved logins",
          "ids": [
            "manage-saved-logins"
          ]
        },
        {
          "key": "hide.context-reveal-password",
          "label": "Reveal password",
          "ids": [
            "context-reveal-password"
          ]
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
          ]
        },
        {
          "key": "hide.context-reloadimage",
          "label": "Reload image",
          "ids": [
            "context-reloadimage"
          ]
        },
        {
          "key": "hide.context-saveimage",
          "label": "Save image as",
          "ids": [
            "context-saveimage"
          ]
        },
        {
          "key": "hide.context-copyimage-contents",
          "label": "Copy image",
          "ids": [
            "context-copyimage-contents"
          ]
        },
        {
          "key": "hide.context-copyimage",
          "label": "Copy image link",
          "ids": [
            "context-copyimage"
          ]
        },
        {
          "key": "hide.context-sendimage",
          "label": "Email image",
          "ids": [
            "context-sendimage"
          ]
        },
        {
          "key": "hide.context-imagetext",
          "label": "Copy text from image",
          "ids": [
            "context-imagetext"
          ]
        },
        {
          "key": "hide.context-viewimageinfo",
          "label": "View image info",
          "ids": [
            "context-viewimageinfo"
          ]
        },
        {
          "key": "hide.context-viewimagedesc",
          "label": "View image description",
          "ids": [
            "context-viewimagedesc"
          ]
        },
        {
          "key": "hide.context-visual-search",
          "label": "Visual search",
          "ids": [
            "context-visual-search"
          ]
        },
        {
          "key": "hide.context-setDesktopBackground",
          "label": "Set as desktop background",
          "ids": [
            "context-setDesktopBackground"
          ]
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
          ]
        },
        {
          "key": "hide.context-media-mute",
          "label": "Mute or unmute",
          "ids": [
            "context-media-mute",
            "context-media-unmute"
          ]
        },
        {
          "key": "hide.context-media-playbackrate",
          "label": "Playback speed",
          "ids": [
            "context-media-playbackrate"
          ]
        },
        {
          "key": "hide.context-media-loop",
          "label": "Loop",
          "ids": [
            "context-media-loop"
          ]
        },
        {
          "key": "hide.context-video-fullscreen",
          "label": "Full screen",
          "ids": [
            "context-video-fullscreen"
          ]
        },
        {
          "key": "hide.context-leave-dom-fullscreen",
          "label": "Exit full screen",
          "ids": [
            "context-leave-dom-fullscreen"
          ]
        },
        {
          "key": "hide.context-media-hidecontrols",
          "label": "Show or hide controls",
          "ids": [
            "context-media-hidecontrols",
            "context-media-showcontrols"
          ]
        },
        {
          "key": "hide.context-viewvideo",
          "label": "Open video in new tab",
          "ids": [
            "context-viewvideo"
          ]
        },
        {
          "key": "hide.context-video-pictureinpicture",
          "label": "Picture-in-picture",
          "ids": [
            "context-video-pictureinpicture"
          ]
        },
        {
          "key": "hide.context-video-saveimage",
          "label": "Save frame as image",
          "ids": [
            "context-video-saveimage"
          ]
        },
        {
          "key": "hide.context-savevideo",
          "label": "Save video",
          "ids": [
            "context-savevideo"
          ]
        },
        {
          "key": "hide.context-saveaudio",
          "label": "Save audio",
          "ids": [
            "context-saveaudio"
          ]
        },
        {
          "key": "hide.context-copyvideourl",
          "label": "Copy video link",
          "ids": [
            "context-copyvideourl"
          ]
        },
        {
          "key": "hide.context-copyaudiourl",
          "label": "Copy audio link",
          "ids": [
            "context-copyaudiourl"
          ]
        },
        {
          "key": "hide.context-sendvideo",
          "label": "Email video",
          "ids": [
            "context-sendvideo"
          ]
        },
        {
          "key": "hide.context-sendaudio",
          "label": "Email audio",
          "ids": [
            "context-sendaudio"
          ]
        },
        {
          "key": "hide.context-media-eme-learnmore",
          "label": "Learn about protected content",
          "ids": [
            "context-media-eme-learnmore"
          ]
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
          ]
        },
        {
          "key": "hide.context-pdfjs-highlight-selection",
          "label": "Highlight",
          "ids": [
            "context-pdfjs-highlight-selection"
          ]
        },
        {
          "key": "hide.context-pdfjs-undo",
          "label": "Undo",
          "ids": [
            "context-pdfjs-undo"
          ]
        },
        {
          "key": "hide.context-pdfjs-redo",
          "label": "Redo",
          "ids": [
            "context-pdfjs-redo"
          ]
        },
        {
          "key": "hide.context-pdfjs-cut",
          "label": "Cut",
          "ids": [
            "context-pdfjs-cut"
          ]
        },
        {
          "key": "hide.context-pdfjs-copy",
          "label": "Copy",
          "ids": [
            "context-pdfjs-copy"
          ]
        },
        {
          "key": "hide.context-pdfjs-paste",
          "label": "Paste",
          "ids": [
            "context-pdfjs-paste"
          ]
        },
        {
          "key": "hide.context-pdfjs-delete",
          "label": "Delete",
          "ids": [
            "context-pdfjs-delete"
          ]
        },
        {
          "key": "hide.context-pdfjs-select-all",
          "label": "Select all",
          "ids": [
            "context-pdfjs-select-all"
          ]
        },
        {
          "key": "hide.context-pdfjs-copy-page",
          "label": "Copy page",
          "ids": [
            "context-pdfjs-copy-page"
          ]
        },
        {
          "key": "hide.context-pdfjs-cut-page",
          "label": "Cut page",
          "ids": [
            "context-pdfjs-cut-page"
          ]
        },
        {
          "key": "hide.context-pdfjs-delete-page",
          "label": "Delete page",
          "ids": [
            "context-pdfjs-delete-page"
          ]
        },
        {
          "key": "hide.context-pdfjs-save-page",
          "label": "Save page",
          "ids": [
            "context-pdfjs-save-page"
          ]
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
          ]
        },
        {
          "key": "hide.toolbar-context-customize",
          "label": "Customize toolbar",
          "ids": [
            "toolbar-context-customize"
          ]
        },
        {
          "key": "hide.toolbar-context-customize-sidebar",
          "label": "Customize sidebar",
          "ids": [
            "toolbar-context-customize-sidebar"
          ]
        },
        {
          "key": "hide.toolbar-context-toggle-vertical-tabs",
          "label": "Toggle vertical tabs",
          "ids": [
            "toolbar-context-toggle-vertical-tabs"
          ]
        },
        {
          "key": "hide.toolbar-context-move-to-panel",
          "label": "Move to overflow menu",
          "ids": [
            "toolbar-context-move-to-panel"
          ]
        },
        {
          "key": "hide.toolbar-context-remove-from-toolbar",
          "label": "Remove from toolbar",
          "ids": [
            "toolbar-context-remove-from-toolbar"
          ]
        },
        {
          "key": "hide.toolbar-context-pin-to-toolbar",
          "label": "Pin to toolbar",
          "ids": [
            "toolbar-context-pin-to-toolbar"
          ]
        },
        {
          "key": "hide.toolbar-context-autohide-downloads-button",
          "label": "Auto-hide downloads button",
          "ids": [
            "toolbar-context-autohide-downloads-button"
          ]
        },
        {
          "key": "hide.toolbar-context-always-open-downloads-panel",
          "label": "Always open downloads panel",
          "ids": [
            "toolbar-context-always-open-downloads-panel"
          ]
        },
        {
          "key": "hide.toolbar-context-always-show-extensions-button",
          "label": "Always show extensions button",
          "ids": [
            "toolbar-context-always-show-extensions-button"
          ]
        },
        {
          "key": "hide.toolbar-context-full-screen-autohide",
          "label": "Auto-hide toolbars",
          "ids": [
            "toolbar-context-full-screen-autohide"
          ]
        },
        {
          "key": "hide.toolbar-context-full-screen-exit",
          "label": "Exit full screen",
          "ids": [
            "toolbar-context-full-screen-exit"
          ]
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
          ]
        },
        {
          "key": "hide.toolbar-context-reloadSelectedTab",
          "label": "Reload",
          "ids": [
            "toolbar-context-reloadSelectedTab",
            "toolbar-context-reloadSelectedTabs"
          ]
        },
        {
          "key": "hide.toolbar-context-bookmarkSelectedTab",
          "label": "Bookmark",
          "ids": [
            "toolbar-context-bookmarkSelectedTab",
            "toolbar-context-bookmarkSelectedTabs"
          ]
        },
        {
          "key": "hide.toolbar-context-selectAllTabs",
          "label": "Select all tabs",
          "ids": [
            "toolbar-context-selectAllTabs"
          ]
        },
        {
          "key": "hide.toolbar-context-undoCloseTab",
          "label": "Reopen closed tab",
          "ids": [
            "toolbar-context-undoCloseTab"
          ]
        },
        {
          "key": "hide.toolbar-context-manage-extension",
          "label": "Manage extension",
          "ids": [
            "toolbar-context-manage-extension"
          ]
        },
        {
          "key": "hide.toolbar-context-remove-extension",
          "label": "Remove extension",
          "ids": [
            "toolbar-context-remove-extension"
          ]
        },
        {
          "key": "hide.toolbar-context-report-extension",
          "label": "Report extension",
          "ids": [
            "toolbar-context-report-extension"
          ]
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
          ]
        },
        {
          "key": "hide.placesContext_open-newtab",
          "label": "Open in new tab",
          "ids": [
            "placesContext_open:newtab"
          ]
        },
        {
          "key": "hide.placesContext_open-newcontainertab",
          "label": "Open in container",
          "ids": [
            "placesContext_open:newcontainertab"
          ]
        },
        {
          "key": "hide.placesContext_open-newwindow",
          "label": "Open in new window",
          "ids": [
            "placesContext_open:newwindow"
          ]
        },
        {
          "key": "hide.placesContext_open-newprivatewindow",
          "label": "Open in private window",
          "ids": [
            "placesContext_open:newprivatewindow"
          ]
        },
        {
          "key": "hide.placesContext_openBookmarkContainer-tabs",
          "label": "Open all in tabs",
          "ids": [
            "placesContext_openBookmarkContainer:tabs",
            "placesContext_openBookmarkLinks:tabs",
            "placesContext_openContainer:tabs",
            "placesContext_openLinks:tabs"
          ]
        },
        {
          "key": "hide.placesContext_showInFolder",
          "label": "Show in folder",
          "ids": [
            "placesContext_showInFolder"
          ]
        },
        {
          "key": "hide.placesContext_showAllBookmarks",
          "label": "Show all bookmarks",
          "ids": [
            "placesContext_showAllBookmarks"
          ]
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
          ]
        },
        {
          "key": "hide.placesContext_new-folder",
          "label": "Add folder",
          "ids": [
            "placesContext_new:folder"
          ]
        },
        {
          "key": "hide.placesContext_new-separator",
          "label": "Add separator command",
          "ids": [
            "placesContext_new:separator"
          ]
        },
        {
          "key": "hide.placesContext_createBookmark",
          "label": "Bookmark page",
          "ids": [
            "placesContext_createBookmark"
          ]
        },
        {
          "key": "hide.placesContext_show_bookmark-info",
          "label": "Edit properties",
          "ids": [
            "placesContext_show_bookmark:info",
            "placesContext_show:info",
            "placesContext_show_folder:info"
          ]
        },
        {
          "key": "hide.placesContext_sortBy-name",
          "label": "Sort by name",
          "ids": [
            "placesContext_sortBy:name"
          ]
        },
        {
          "key": "hide.placesContext_cut",
          "label": "Cut",
          "ids": [
            "placesContext_cut"
          ]
        },
        {
          "key": "hide.placesContext_copy",
          "label": "Copy",
          "ids": [
            "placesContext_copy"
          ]
        },
        {
          "key": "hide.placesContext_paste",
          "label": "Paste",
          "ids": [
            "placesContext_paste"
          ]
        },
        {
          "key": "hide.placesContext_deleteBookmark",
          "label": "Delete bookmark",
          "ids": [
            "placesContext_deleteBookmark"
          ]
        },
        {
          "key": "hide.placesContext_deleteFolder",
          "label": "Delete folder",
          "ids": [
            "placesContext_deleteFolder"
          ]
        },
        {
          "key": "hide.placesContext_delete",
          "label": "Delete item",
          "ids": [
            "placesContext_delete"
          ]
        },
        {
          "key": "hide.placesContext_delete_history",
          "label": "Delete history entry",
          "ids": [
            "placesContext_delete_history"
          ]
        },
        {
          "key": "hide.placesContext_deleteHost",
          "label": "Forget about this site",
          "ids": [
            "placesContext_deleteHost"
          ]
        },
        {
          "key": "hide.placesContext_removeTag",
          "label": "Remove tag",
          "ids": [
            "placesContext_removeTag"
          ]
        },
        {
          "key": "hide.contentsharing_sharefolder",
          "label": "Share folder",
          "ids": [
            "contentsharing_sharefolder"
          ]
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
          ]
        },
        {
          "key": "hide.downloads-cmd-resume",
          "label": "Resume",
          "ids": [
            "downloads-cmd-resume"
          ]
        },
        {
          "key": "hide.downloads-cmd-unblock",
          "label": "Unblock",
          "ids": [
            "downloads-cmd-unblock"
          ]
        },
        {
          "key": "hide.downloads-cmd-use-system-default",
          "label": "Open with default app",
          "ids": [
            "downloads-cmd-use-system-default"
          ]
        },
        {
          "key": "hide.downloads-cmd-always-use-system-default",
          "label": "Always use default app",
          "ids": [
            "downloads-cmd-always-use-system-default"
          ]
        },
        {
          "key": "hide.downloads-cmd-always-open-similar-files",
          "label": "Always open similar files",
          "ids": [
            "downloads-cmd-always-open-similar-files"
          ]
        },
        {
          "key": "hide.downloads-cmd-show-menuitem-2",
          "label": "Show in folder",
          "ids": [
            "downloads-cmd-show-menuitem-2"
          ]
        },
        {
          "key": "hide.downloads-cmd-go-to-download-page",
          "label": "Go to download page",
          "ids": [
            "downloads-cmd-go-to-download-page"
          ]
        },
        {
          "key": "hide.downloads-cmd-copy-download-link",
          "label": "Copy download link",
          "ids": [
            "downloads-cmd-copy-download-link"
          ]
        },
        {
          "key": "hide.downloads-cmd-delete-file",
          "label": "Delete file",
          "ids": [
            "downloads-cmd-delete-file"
          ]
        },
        {
          "key": "hide.downloads-cmd-remove-from-history",
          "label": "Remove from history",
          "ids": [
            "downloads-cmd-remove-from-history"
          ]
        },
        {
          "key": "hide.downloads-cmd-clear-list",
          "label": "Clear list",
          "ids": [
            "downloads-cmd-clear-list"
          ]
        },
        {
          "key": "hide.downloads-cmd-clear-downloads",
          "label": "Clear downloads",
          "ids": [
            "downloads-cmd-clear-downloads"
          ]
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
          ]
        },
        {
          "key": "hide.unified-extensions-context-menu-move-widget-up",
          "label": "Move up",
          "ids": [
            "unified-extensions-context-menu-move-widget-up"
          ]
        },
        {
          "key": "hide.unified-extensions-context-menu-move-widget-down",
          "label": "Move down",
          "ids": [
            "unified-extensions-context-menu-move-widget-down"
          ]
        },
        {
          "key": "hide.unified-extensions-context-menu-manage-extension",
          "label": "Manage extension",
          "ids": [
            "unified-extensions-context-menu-manage-extension"
          ]
        },
        {
          "key": "hide.unified-extensions-context-menu-remove-extension",
          "label": "Remove extension",
          "ids": [
            "unified-extensions-context-menu-remove-extension"
          ]
        },
        {
          "key": "hide.unified-extensions-context-menu-report-extension",
          "label": "Report extension",
          "ids": [
            "unified-extensions-context-menu-report-extension"
          ]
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
  function refresh(){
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
    document.documentElement.append(host);
    function add(parent,tag,txt='',cls=''){
      const node=html(tag);node.textContent=txt;node.className=cls;parent.append(node);return node;
    }
    add(shadow,'style',`
    :host{color-scheme:light dark}
    *{box-sizing:border-box;font:inherit;color:inherit}
    .box{width:min(740px,94vw);height:min(710px,88vh);background:light-dark(#fafafc,#212127);color:light-dark(#22232a,#f3f3fa);box-shadow:0 20px 80px #0005;border:1px solid #8885;border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:13px;font:14px system-ui}
    header,footer,.row,.bar,label{display:flex;align-items:center;gap:8px}
    h2{margin:0;font-size:22px;font-weight:650;flex:1}
    input,select,button{border-radius:8px;border:1px solid #8885;background:#8881;padding:7px 10px;min-width:0}
    option{background:Canvas;color:CanvasText}
    button,select,label{cursor:pointer}
    button:hover,.row:hover{background:#9284ff22}
    button:disabled{opacity:.35;cursor:default}
    .primary{background:#6244cc;color:white;padding-inline:22px}
    .primary:hover{background:#5339b8}
    .list{flex:1;overflow:auto;min-height:0;padding-right:5px}
    .row{border-bottom:1px solid #8883;padding:7px 4px}
    .row button{padding:4px 10px}
    .row label,.search,.note{flex:1}
    .note,small{font-size:12px;opacity:.77}
    small{display:block;margin-top:2px}
    input[type=checkbox]{accent-color:#8064ef;width:16px;height:16px}
    .row[draggable=true]{cursor:grab}
    .over{box-shadow:inset 0 2px #9284ff}
    .bar,footer{flex-wrap:wrap}
    `);
    const box=add(shadow,'section','','box');
    box.setAttribute('role','dialog');box.setAttribute('aria-label','Menu Studio');
    const header=add(box,'header');add(header,'h2','Menu Studio');
    const button=(parent,label,fn,title=label)=>{
      const b=add(parent,'button',label);b.title=title;b.setAttribute('aria-label',title);b.onclick=fn;return b;
    };
    button(header,'Done',close).className='primary';
    const bar=add(box,'div','','bar'),select=add(bar,'select');
    select.setAttribute('aria-label','Choose menu');
    for(const [id,name] of Object.entries(menus))add(select,'option',name).value=id;
    const search=add(bar,'input','','search');search.placeholder='Find an action in this menu';
    const options=add(box,'div','','bar');
    const list=add(box,'div','','list');
    const foot=add(box,'footer');
    const note=add(foot,'span','','note');
    button(foot,'Reset order',()=>{prefs.clearUserPref('order.'+select.value);load()});
    button(foot,'Show all in menu',()=>{for(const i of data)prefs.setBoolPref(i.key,false);render()});
    function toggle(parent,label,key,def=false,invert=false){
      const wrap=add(parent,'label'),input=add(wrap,'input');input.type='checkbox';
      input.checked=flag(key,def)!==invert;
      input.onchange=()=>prefs.setBoolPref(key,input.checked!==invert);
      return add(wrap,'span',label);
    }
    let data=[],drag=null;
    function load(){
      const id=select.value,root=document.getElementById(id);
      const native=Array.from(root?.children||[]).map(n=>byId.get(n.id)?.key).filter(Boolean);
      data=ranked(items.filter(i=>i.menu===id),saved(id).length?saved(id):native,i=>i.key)
        .sort((a,b)=>Number(fixed.has(a.ids[0]))-Number(fixed.has(b.ids[0])));
      options.replaceChildren();
      toggle(options,'Enabled','enabled',true);
      toggle(options,'Custom order','sort',true);
      toggle(options,'Hide all dividers','lines');
      toggle(options,'Hide here','lines.'+id);
      search.value='';list.scrollTop=0;render();
    }
    function move(from,to){
      if(from===to||from<0||to<0||to>=data.length)return;
      data.splice(to,0,data.splice(from,1)[0]);
      prefs.setStringPref('order.'+select.value,JSON.stringify(data.map(i=>i.key)));
      render();list.children[to]?.scrollIntoView({block:'nearest'});
    }
    function render(){
      const top=list.scrollTop;
      list.replaceChildren();drag=null;
      const q=search.value.trim().toLowerCase();
      note.textContent=q?'Clear search to reorder.':'Checked = shown when applicable. Drag or use arrows. Changes save automatically.';
      data.forEach((item,i)=>{
        if(q&&!(item.label+' '+item.group).toLowerCase().includes(q))return;
        const row=add(list,'div','','row');
        const name=toggle(row,item.label,item.key,false,true);
        add(name,'small',item.group);
        if(fixed.has(item.ids[0])){add(row,'small','Inside group');return}
        if(q)return;
        row.draggable=true;
        row.ondragstart=e=>{drag=i;e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='move'};
        row.ondragover=e=>{if(drag!==null){e.preventDefault();row.classList.add('over')}};
        row.ondragleave=()=>row.classList.remove('over');
        row.ondrop=e=>{if(drag!==null){e.preventDefault();row.classList.remove('over');move(drag,i)}};
        row.ondragend=()=>{drag=null;for(const n of list.children)n.classList.remove('over')};
        button(row,'⤒',()=>move(i,0),'Move to top').disabled=i===0;
        button(row,'↑',()=>move(i,i-1),'Move up').disabled=i===0;
        button(row,'↓',()=>move(i,i+1),'Move down').disabled=i===data.length-1||fixed.has(data[i+1].ids[0]);
      });
      if(!list.children.length)add(list,'p','No matching actions.');
      list.scrollTop=top;
    }
    select.onchange=load;search.oninput=render;load();search.focus();
    host.addEventListener('click',e=>{if(e.composedPath()[0]===host)close()});
  }
  function keydown(e){
    if(e.key==='Escape'&&panel){e.preventDefault();e.stopPropagation();close();return}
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
    prefs.removeObserver('',refresh);sheet.remove();delete window.MenuStudio;
  }
  window.MenuStudio={open,close,destroy};
  window.addEventListener('unload',destroy,{once:true});
})();

