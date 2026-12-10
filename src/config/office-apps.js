// The Word and PowerPoint references share one set of screens. Each app says where its data lives and what its
// second catalogue is: Word has field codes (the formulas of Word), PowerPoint has animations and transitions.

export const OFFICE_APPS = {
  word: {
    id: 'word', base: '/word', title: 'Word reference', short: 'Word', icon: 'FileType', module: 'word',
    lede: (n) => `${n.features} features by ribbon tab with steps, ${n.catalog} field codes with a live result, ${n.recipes} practical recipes, Windows and Mac shortcuts, automation and guides.`,
    catalogTab: 'Field codes', catalogNoun: 'field', catalogSearch: 'Search: page, date, merge, if, toc',
    featureSearch: 'Search: mail merge, header, track, contents',
    recipeSearch: 'Search: engagement letter, landscape, page numbers',
    shortcutSearch: 'Search, for example footnote, field, heading',
    load: async () => {
      const [f, c, s, r] = await Promise.all([import('./word-features.js'), import('./word-fields.js'), import('./word-shortcuts.js'), import('./word-recipes.js')]);
      return {
        features: f.wordFeatures(), catalog: c.wordFields(), catalogKey: 'name', switches: c.SWITCHES, general: c.GENERAL_SWITCHES,
        shortcuts: s.SHORTCUT_GROUPS, ribbon: s.RIBBON_KEYS, recipes: r.RECIPES, groups: r.RECIPE_GROUPS,
      };
    },
    automation: [
      'Templates hold the letterhead, styles and standard clauses; every document starts right.',
      'Document properties and DOCPROPERTY fields: type the client name once, see it everywhere.',
      'Mail merge from the Excel client list: letters, emails, labels in one run.',
      'Quick Parts and AutoText insert standard clauses by name with F3.',
      'Macros (VBA) do the repeated clean up and formatting in one click.',
      'Power Automate fills a Word template from a form or a list and saves or emails it as PDF.',
    ],
  },
  powerpoint: {
    id: 'powerpoint', base: '/powerpoint', title: 'PowerPoint reference', short: 'PowerPoint', icon: 'Presentation', module: 'powerpoint',
    lede: (n) => `${n.features} features by ribbon tab with steps, ${n.catalog} animations and transitions with a live preview, ${n.recipes} practical recipes, Windows and Mac shortcuts for editing and presenting, automation and guides.`,
    catalogTab: 'Animations and transitions', catalogNoun: 'effect', catalogSearch: 'Search: fade, morph, wipe, emphasis',
    featureSearch: 'Search: master, presenter, zoom, video',
    recipeSearch: 'Search: chart, agenda, handout, loop',
    shortcutSearch: 'Search, for example black screen, duplicate, group',
    load: async () => {
      const [f, c, s, r] = await Promise.all([import('./ppt-features.js'), import('./ppt-effects.js'), import('./ppt-shortcuts.js'), import('./ppt-recipes.js')]);
      return { features: f.pptFeatures(), catalog: c.pptEffects(), catalogKey: 'id', shortcuts: s.SHORTCUT_GROUPS, ribbon: s.RIBBON_KEYS, recipes: r.RECIPES, groups: r.RECIPE_GROUPS };
    },
    automation: [
      'The slide master and a firm template make every deck look right without effort.',
      'Charts and tables pasted with links update from the Excel workings.',
      'Reuse Slides builds a new deck from a library of approved slides.',
      'Recorded narration and timings turn a deck into a training video.',
      'Macros (VBA) update every linked chart, export PDFs or change fonts across many files.',
      'Power Automate and Office Scripts can prepare the Excel data that the deck links to.',
    ],
  },
};

export const appFromPath = (path) => OFFICE_APPS[String(path).split('/')[1]];
