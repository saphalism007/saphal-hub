// PowerPoint keyboard shortcuts for Windows and Mac, from Microsoft's pages "Use keyboard shortcuts to create
// PowerPoint presentations" and "Use keyboard shortcuts to deliver PowerPoint presentations" (Windows and macOS
// tabs, checked 11 Dec 2026). Labels are written for this app. Row: [action, Windows keys, Mac keys]

export const SHORTCUT_GROUPS = [
  {
    id: 'daily', title: 'Used every day',
    rows: [
      ['New presentation', 'Ctrl+N', 'Cmd+N'], ['New from a template', '', 'Cmd+Shift+P'], ['Open', 'Ctrl+O', 'Cmd+O'], ['Save', 'Ctrl+S', 'Cmd+S'], ['Save As', 'Ctrl+Shift+S', 'Cmd+Shift+S'],
      ['Undo', 'Ctrl+Z', 'Cmd+Z'], ['Redo', 'Ctrl+Y', 'Cmd+Y'], ['Find', 'Ctrl+F', 'Cmd+F'], ['Replace', 'Ctrl+H', 'Cmd+Shift+H'], ['Print', 'Ctrl+P', 'Cmd+P'],
      ['Close the presentation', 'Ctrl+D', 'Cmd+W'], ['Quit PowerPoint', 'Ctrl+Q', 'Cmd+Q'], ['Cut, copy, paste', 'Ctrl+X, Ctrl+C, Ctrl+V', 'Cmd+X, Cmd+C, Cmd+V'],
      ['Select all', 'Ctrl+A', 'Cmd+A'], ['Insert a link', 'Ctrl+K', 'Cmd+K'], ['New comment', 'Ctrl+Alt+M', 'Cmd+Shift+M'], ['Help', 'F1', 'F1'],
    ],
  },
  {
    id: 'slides', title: 'Slides and views',
    rows: [
      ['New slide', 'Ctrl+M', 'Cmd+Shift+N'], ['Duplicate slide', 'Ctrl+Shift+D', 'Cmd+Shift+D'], ['Next or previous slide', 'Page Down, Page Up', 'Page Down, Page Up'],
      ['Move the slide up or down', 'Ctrl+Up, Ctrl+Down', 'Cmd+Up, Cmd+Down'], ['Move the slide to the start or end', 'Ctrl+Shift+Up, Ctrl+Shift+Down', 'Cmd+Shift+Up, Cmd+Shift+Down'],
      ['Zoom in or out', 'Ctrl++, Ctrl+-', 'Cmd++, Cmd+-'], ['Fit the slide to the window', 'Ctrl+Alt+O', 'Cmd+Option+O'],
      ['Normal, Slide Sorter, Notes Page, Outline view', '', 'Cmd+1, Cmd+2, Cmd+3, Cmd+4'], ['Slide Master view', '', 'Cmd+Option+1'],
      ['Switch outline and thumbnails', 'Ctrl+Shift+Tab', 'Control+Shift+Tab'], ['Show or hide guides', 'Alt+F9', 'Cmd+Option+Control+G'], ['Show or hide the grid', 'Shift+F9', 'Shift+F9'],
      ['Move between panes', 'F6, Shift+F6', 'F6, Shift+F6'], ['Selection pane', 'Alt+F10', ''], ['Format background', '', 'Cmd+Shift+2'], ['Hide or show the ribbon', 'Ctrl+F1', ''],
    ],
  },
  {
    id: 'text', title: 'Text',
    rows: [
      ['Bold, italic, underline', 'Ctrl+B, Ctrl+I, Ctrl+U', 'Cmd+B, Cmd+I, Cmd+U'], ['Font dialog', 'Ctrl+T', 'Cmd+T'],
      ['Bigger or smaller font', 'Ctrl+Shift+>, Ctrl+Shift+<', 'Cmd+Shift+>, Cmd+Shift+<'], ['Subscript', 'Ctrl+=', 'Cmd+Control+='], ['Superscript', 'Ctrl+Shift++', 'Cmd+Control+Shift+='],
      ['Remove character formatting', 'Ctrl+Space', 'Control+Space'], ['Change case', 'Shift+F3', 'Shift+F3'],
      ['Centre, justify, left, right', 'Ctrl+E, Ctrl+J, Ctrl+L, Ctrl+R', 'Cmd+E, Cmd+J, Cmd+L, Cmd+R'], ['Paragraph dialog', '', 'Cmd+Option+M'],
      ['Copy and paste formatting', 'Ctrl+Shift+C, Ctrl+Shift+V', 'Cmd+Shift+C, Cmd+Shift+V'], ['Promote or demote a bullet', 'Alt+Shift+Left, Alt+Shift+Right', 'Cmd+[, Cmd+]'],
      ['Move bullets up or down', 'Alt+Shift+Up, Alt+Shift+Down', ''], ['Tab inside a table cell', 'Ctrl+Tab', 'Option+Shift+Tab'], ['Next or previous table cell', 'Tab, Shift+Tab', 'Tab, Shift+Tab'],
      ['Delete a word to the left', 'Ctrl+Backspace', 'Cmd+Delete'], ['Start or end of the text box', 'Ctrl+Home, Ctrl+End', 'Cmd+Up, Cmd+Down'],
    ],
  },
  {
    id: 'objects', title: 'Shapes and objects',
    rows: [
      ['Duplicate the object', 'Ctrl+D', 'Control+D'], ['Group', 'Ctrl+G', 'Cmd+Option+G'], ['Ungroup', 'Ctrl+Shift+G', 'Cmd+Option+Shift+G'], ['Regroup', 'Ctrl+Shift+J', 'Cmd+Option+J'],
      ['Rotate 15 degrees right or left', 'Alt+Right, Alt+Left', 'Option+Right, Option+Left'], ['Bring forward or send backward one step', 'Ctrl+Shift+], Ctrl+Shift+[', 'Cmd+Option+Shift+F, Cmd+Option+Shift+B'],
      ['Bring to front or send to back', '', 'Cmd+Shift+F, Cmd+Shift+B'], ['Nudge the object', '', 'Arrow keys'], ['Resize the object', '', 'Shift+Arrow keys'],
      ['Select the next object', 'Tab, Shift+Tab', 'Tab, Shift+Tab'], ['Edit text in the selected object', 'Enter', 'Return'], ['Select the object from its text', 'Esc', 'Esc'], ['Insert an equation', 'Alt+=', ''],
    ],
  },
  {
    id: 'show', title: 'During the slide show',
    rows: [
      ['Start from the beginning', 'F5', 'Cmd+Shift+Return'], ['Start from this slide', 'Shift+F5', 'Cmd+Return'], ['Start in Presenter view', 'Alt+F5', 'Option+Return'],
      ['Next animation or slide', 'N, Enter, Space, Right, Down, Page Down', 'N, Space, Right, Down, Page Down'], ['Previous animation or slide', 'P, Backspace, Left, Up, Page Up', 'P, Delete, Left, Up, Page Up'],
      ['Go to slide number', 'Type the number, then Enter', 'Type the number, then Return'], ['Show all slides', 'Ctrl+S', ''], ['Next hidden slide', 'H', 'H'],
      ['Black screen and back', 'B or .', 'B or .'], ['White screen and back', 'W or ,', 'W or ,'], ['First or last slide', 'Home, End', 'Fn+Left, Fn+Right'],
      ['Laser pointer', 'Ctrl+L', 'Cmd+L'], ['Pen', 'Ctrl+P', 'Cmd+P'], ['Back to arrow pointer', 'Ctrl+A', 'Cmd+A'], ['Eraser', 'Ctrl+E', ''], ['Erase all drawing on the slide', 'E', 'Shift+E'],
      ['Hide pointer and buttons', 'Ctrl+H', 'Control+H'], ['Show or hide ink', 'Ctrl+M', ''], ['Subtitles menu', 'Alt+J', ''], ['End the show', 'Esc', 'Esc or Cmd+.'],
    ],
  },
  {
    id: 'media', title: 'Video and audio',
    rows: [
      ['Play or pause', 'Alt+P or Ctrl+Space', 'Space'], ['Stop', 'Alt+Q', ''], ['Volume up or down', 'Alt+Up, Alt+Down', ''], ['Mute', 'Alt+U', ''],
      ['Forward or back three seconds', 'Alt+Shift+Page Down, Alt+Shift+Page Up', ''], ['Next or previous bookmark', 'Alt+End, Alt+Home', ''],
    ],
  },
];

export const RIBBON_KEYS = [
  ['File', 'Alt, F'], ['Home tab', 'Alt, H'], ['Insert tab', 'Alt, N'], ['Draw tab', 'Alt, J, I'], ['Design tab', 'Alt, G'], ['Transitions tab', 'Alt, K'],
  ['Animations tab', 'Alt, A'], ['Slide Show tab', 'Alt, S'], ['Record tab', 'Alt, E'], ['Review tab', 'Alt, R'], ['View tab', 'Alt, W'], ['Search box', 'Alt, Q'],
  ['Font size box', 'Alt, H, F, S'], ['Zoom dialog', 'Alt, W, Q'],
];
