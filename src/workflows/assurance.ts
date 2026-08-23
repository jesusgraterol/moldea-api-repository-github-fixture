/**
 * Returns the repository paths selected for fixture assurance.
 * @param changedPaths The changed paths supplied by the fixture workflow.
 * @returns A detached path list for downstream inspection.
 */
export const selectAssurancePaths = (changedPaths: string[]): string[] => [...changedPaths];
