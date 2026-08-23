// repository-analysis contracts referenced by the custom fixture agent
export const RepositoryAnalysisInput = Object.freeze({
  changedPaths: 'string[]',
});

export const RepositoryAnalysisOutput = Object.freeze({
  affectedPaths: 'string[]',
});

export const ReadRepositoryFileInput = Object.freeze({
  path: 'string',
});

export const ReadRepositoryFileOutput = Object.freeze({
  content: 'string | null',
});
