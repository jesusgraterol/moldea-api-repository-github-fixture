// exact committed fixture content keyed by repository-root path
const REPOSITORY_CONTENT = new Map<string, string>([
  ['/src/repository/relationships.ts', 'relationship implementation'],
]);

/**
 * Reads one selected file from the fixture repository snapshot.
 * @param path The repository-root path to read.
 * @returns The committed fixture content when the path is available.
 */
export const readRepositoryFile = (path: string): string | null =>
  REPOSITORY_CONTENT.get(path) ?? null;
