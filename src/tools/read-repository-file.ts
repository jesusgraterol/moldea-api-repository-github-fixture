import { readRepositoryFile } from '../repository/reader.js';

/**
 * Executes the fixture repository-file tool.
 * @param path The selected repository-root path.
 * @returns The committed fixture content when available.
 */
export const readRepositoryFileTool = (path: string): string | null => readRepositoryFile(path);
