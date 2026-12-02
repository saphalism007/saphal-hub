// Shared by the build (index creation) and the browser (index loading). Keep in step.
export const SEARCH_OPTIONS = {
  fields: ['title', 'summary', 'headings', 'tags', 'body'],
  storeFields: ['title', 'summary', 'module', 'section'],
  searchOptions: {
    boost: { title: 4, tags: 2.5, headings: 2, summary: 1.5 },
    fuzzy: 0.2,
    prefix: true,
    combineWith: 'AND',
  },
};
