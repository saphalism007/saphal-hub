// Word keyboard shortcuts for Windows and Mac, from Microsoft's "Keyboard shortcuts in Word" page (Windows and
// Word for Mac sections, checked 11 Dec 2026). Labels are written for this app. An empty key means Microsoft lists
// no shortcut for that platform. Row: [action, Windows keys, Mac keys]

export const SHORTCUT_GROUPS = [
  {
    id: 'daily', title: 'Used every day',
    rows: [
      ['Open a document', 'Ctrl+O', ''], ['New document', 'Ctrl+N', ''], ['Save', 'Ctrl+S', ''], ['Save As', 'F12', 'Cmd+Shift+S'],
      ['Close the document', 'Ctrl+W', 'Cmd+F4'], ['Cut', 'Ctrl+X', 'Cmd+X or F2'], ['Copy', 'Ctrl+C', 'Cmd+C or F3'], ['Paste', 'Ctrl+V', 'Cmd+V or F4'],
      ['Paste as text only', 'Ctrl+Shift+V', 'Cmd+Shift+V'], ['Undo', 'Ctrl+Z', 'Cmd+Z or F1'], ['Redo', 'Ctrl+Y', 'Cmd+Y'], ['Find (search pane)', 'Ctrl+F', 'Cmd+F'],
      ['Replace', 'Ctrl+H', 'Control+H'], ['Go To', 'Ctrl+G', 'Cmd+Option+G or F5'], ['Print', 'Ctrl+P', 'Cmd+P'], ['Select all', 'Ctrl+A', 'Cmd+A'],
      ['Print preview', 'Ctrl+Alt+I', ''], ['Insert a link', 'Ctrl+K', ''], ['Cancel a command', 'Esc', ''],
    ],
  },
  {
    id: 'move', title: 'Moving and selecting',
    rows: [
      ['One word left or right', 'Ctrl+Left, Ctrl+Right', 'Option+Left, Option+Right'], ['Up or down one paragraph', 'Ctrl+Up, Ctrl+Down', 'Cmd+Up, Cmd+Down'],
      ['Start or end of the line', 'Home, End', 'Cmd+Left, Cmd+Right'], ['Top of the previous or next page', 'Ctrl+Page Up, Ctrl+Page Down', 'Cmd+Page Up, Cmd+Page Down'],
      ['Start or end of the document', 'Ctrl+Home, Ctrl+End', 'Cmd+Home, Cmd+End'], ['Back to the last edit', 'Shift+F5', 'Shift+F5'],
      ['Select a word at a time', 'Ctrl+Shift+Left, Ctrl+Shift+Right', 'Shift+Option+Left, Shift+Option+Right'],
      ['Select to the start or end of the line', 'Shift+Home, Shift+End', 'Cmd+Shift+Left, Cmd+Shift+Right'],
      ['Select to the start or end of the paragraph', 'Ctrl+Shift+Up, Ctrl+Shift+Down', 'Cmd+Shift+Up, Cmd+Shift+Down'],
      ['Select to the start or end of the document', 'Ctrl+Shift+Home, Ctrl+Shift+End', 'Cmd+Shift+Home, Cmd+Shift+End'],
      ['Extend selection (press again for word, sentence, paragraph)', 'F8', 'F8'], ['Shrink the selection', 'Shift+F8', 'Shift+F8'],
      ['Select a vertical block of text', 'Ctrl+Shift+F8', 'Cmd+Shift+F8'],
    ],
  },
  {
    id: 'char', title: 'Character formatting',
    rows: [
      ['Font dialog', 'Ctrl+D', 'Cmd+D'], ['Bigger or smaller font', 'Ctrl+Shift+>, Ctrl+Shift+<', 'Cmd+Shift+>, Cmd+Shift+<'],
      ['Font one point bigger or smaller', 'Ctrl+], Ctrl+[', 'Cmd+], Cmd+['], ['Change case', 'Shift+F3', 'Shift+F3'], ['All capitals', 'Ctrl+Shift+A', 'Cmd+Shift+A'],
      ['Bold', 'Ctrl+B', 'Cmd+B'], ['Italic', 'Ctrl+I', 'Cmd+I'], ['Underline', 'Ctrl+U', 'Cmd+U'], ['Underline words only', 'Ctrl+Shift+W', 'Cmd+Shift+W'],
      ['Double underline', 'Ctrl+Shift+D', 'Cmd+Shift+D'], ['Small capitals', 'Ctrl+Shift+K', 'Cmd+Shift+K'], ['Strikethrough', '', 'Cmd+Shift+X'],
      ['Subscript', 'Ctrl+=', ''], ['Superscript', 'Ctrl+Shift++', ''], ['Hidden text', 'Ctrl+Shift+H', ''],
      ['Remove character formatting', 'Ctrl+Space', ''], ['Copy formatting', 'Ctrl+Alt+C', 'Cmd+Option+C'], ['Paste formatting', 'Ctrl+Alt+V', 'Cmd+Option+V'],
      ['Show or hide formatting marks', 'Ctrl+Shift+8', ''], ['Reveal Formatting pane', 'Shift+F1', ''],
    ],
  },
  {
    id: 'para', title: 'Paragraphs, styles and breaks',
    rows: [
      ['Centre', 'Ctrl+E', 'Cmd+E'], ['Justify', 'Ctrl+J', 'Cmd+J'], ['Align left', 'Ctrl+L', 'Cmd+L'], ['Align right', 'Ctrl+R', 'Cmd+R'],
      ['Indent the paragraph', 'Ctrl+M', 'Control+Shift+M'], ['Remove the indent', 'Ctrl+Shift+M', 'Cmd+Shift+M'], ['Hanging indent', 'Ctrl+T', 'Cmd+T'], ['Remove the hanging indent', 'Ctrl+Shift+T', 'Cmd+Shift+T'],
      ['Remove paragraph formatting', 'Ctrl+Q', ''], ['Single line spacing', 'Ctrl+1', 'Cmd+1'], ['Double line spacing', 'Ctrl+2', 'Cmd+2'], ['1.5 line spacing', 'Ctrl+5', 'Cmd+5'],
      ['Normal style', 'Ctrl+Shift+N', 'Cmd+Shift+N'], ['Heading 1, 2, 3', 'Ctrl+Alt+1, Ctrl+Alt+2, Ctrl+Alt+3', 'Cmd+Option+1, Cmd+Option+2, Cmd+Option+3'],
      ['List style', '', 'Cmd+Shift+L'], ['Apply Styles box', 'Ctrl+Shift+S', ''], ['Styles pane', 'Ctrl+Alt+Shift+S', ''],
      ['Nonbreaking space (keeps NPR and the amount together)', 'Ctrl+Shift+Space', 'Option+Space'], ['Line break within the paragraph', 'Shift+Enter', 'Shift+Return'],
      ['Page break', 'Ctrl+Enter', 'Cmd+Return'], ['Column break', 'Ctrl+Shift+Enter', 'Cmd+Shift+Return'],
    ],
  },
  {
    id: 'tables', title: 'Tables',
    rows: [
      ['Next cell (adds a row at the end)', 'Tab', 'Tab'], ['Previous cell', 'Shift+Tab', 'Shift+Tab'], ['First or last cell in the row', 'Alt+Home, Alt+End', 'Control+Home, Control+End'],
      ['First or last cell in the column', 'Alt+Page Up, Alt+Page Down', 'Control+Page Up, Control+Page Down'], ['Move the row up or down', 'Alt+Shift+Up, Alt+Shift+Down', ''],
      ['Insert a row', '', 'Cmd+Control+I'], ['Select the whole table', 'Alt+5 on the number pad, Num Lock off', ''], ['Tab character inside a cell', 'Ctrl+Tab', 'Option+Tab'],
    ],
  },
  {
    id: 'long', title: 'Long documents and fields',
    rows: [
      ['Promote or demote a heading (Outline)', 'Alt+Shift+Left, Alt+Shift+Right', 'Control+Shift+Left, Control+Shift+Right'],
      ['Move paragraphs up or down', 'Alt+Shift+Up, Alt+Shift+Down', 'Control+Shift+Up, Control+Shift+Down'],
      ['Expand or collapse all text (Outline)', 'Alt+Shift+A', 'Control+Shift+A'], ['Outline view', 'Ctrl+Alt+O', ''],
      ['Mark a contents entry', 'Alt+Shift+O', ''], ['Footnote', 'Ctrl+Alt+F', 'Cmd+Option+F'], ['Endnote', 'Ctrl+Alt+D', 'Cmd+Option+E'],
      ['Mark an index entry', 'Alt+Shift+X', ''], ['Mark a citation (authorities)', 'Alt+Shift+I', ''],
      ['Insert a DATE field', 'Alt+Shift+D', 'Control+Shift+D'], ['Insert a PAGE field', 'Alt+Shift+P', 'Control+Shift+P'],
      ['Insert empty field braces { }', 'Ctrl+F9', 'Cmd+F9'], ['Update selected fields', 'F9', 'F9'], ['Show the code or result of a field', 'Shift+F9', 'Shift+F9'],
      ['Show all field codes or results', 'Alt+F9', 'Option+F9'], ['Unlink a field (turn it into plain text)', 'Ctrl+Shift+F9', 'Cmd+Shift+F9'],
      ['Next or previous field', 'F11, Shift+F11', 'F11, Shift+F11'], ['Lock a field, or release the lock', 'Ctrl+F11, Ctrl+Shift+F11', 'Cmd+F11, Cmd+Shift+F11'],
      ['Update links to other files', 'Ctrl+Shift+F7', 'Cmd+Shift+F7'], ['Bookmark dialog', 'Ctrl+Shift+F5', 'Cmd+Shift+F5'],
    ],
  },
  {
    id: 'review', title: 'Review',
    rows: [
      ['New comment', 'Ctrl+Alt+M', 'Cmd+Option+A'], ['Track changes on or off', 'Ctrl+Shift+E', 'Cmd+Shift+E'], ['Spelling and grammar', 'F7', 'Cmd+Option+L or F7'],
      ['Next spelling or grammar mistake', 'Alt+F7', 'Option+F7'], ['Thesaurus', 'Shift+F7', 'Shift+F7'], ['Dictionary', '', 'Option+Shift+F7'],
    ],
  },
  {
    id: 'view', title: 'View and windows',
    rows: [
      ['Print Layout view', 'Ctrl+Alt+P', ''], ['Draft view', 'Ctrl+Alt+N', ''], ['Zoom in or out', 'Ctrl++, Ctrl+-', 'Cmd++, Cmd+-'], ['Back to 100 percent', 'Ctrl+0', 'Cmd+0'],
      ['Split the window', 'Ctrl+Alt+S', ''], ['Next document window', 'Ctrl+F6', 'Cmd+`'], ['Show or hide the ribbon', 'Ctrl+F1', 'Cmd+Option+R'],
    ],
  },
  {
    id: 'fkeys', title: 'Function keys',
    rows: [
      ['Help', 'F1', ''], ['Move text (then place the cursor and press Enter)', 'F2', ''], ['Copy text the same way', 'Shift+F2', 'Shift+F2'],
      ['Cut to the Spike (collects many cuts)', 'Ctrl+F3', 'Cmd+F3'], ['Paste the Spike', 'Ctrl+Shift+F3', 'Cmd+Shift+F3'], ['Save selection as a Building Block', 'Alt+F3', 'Option+F3'],
      ['Insert a Quick Part by typing its name', 'F3', ''], ['Repeat the last action', 'F4', ''], ['Repeat the last Find or Go To', 'Shift+F4', 'Shift+F4'],
      ['Move between document, panes and ribbon', 'F6', 'F6'], ['Show ribbon key tips', 'F10', ''], ['Right click menu', 'Shift+F10', 'Shift+F10'],
      ['VBA editor', 'Alt+F11', 'Option+F11'], ['Open dialog', 'Ctrl+F12', ''], ['Close Word', 'Alt+F4', ''],
    ],
  },
];

export const RIBBON_KEYS = [
  ['File (Backstage)', 'Alt, F'], ['Home tab', 'Alt, H'], ['Insert tab', 'Alt, N'], ['Design tab', 'Alt, G'], ['Layout tab', 'Alt, P'], ['References tab', 'Alt, S'],
  ['Mailings tab', 'Alt, M'], ['Review tab', 'Alt, R'], ['View tab', 'Alt, W'], ['Search or Tell Me box', 'Alt, Q'], ['Read Mode', 'Alt, W, F'], ['Proofing language', 'Alt, R, U, L'],
];
