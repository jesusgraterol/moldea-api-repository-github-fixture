// relationship kinds represented by the fixture manifest
export type IRepositoryRelationship = {
  path: string;
  affectedBy: string[];
};

/**
 * Selects relationships that explicitly name a changed repository path.
 * @param relationships The declared repository relationships.
 * @param changedPath The changed repository-root path.
 * @returns The relationships with an exact impact-path match.
 */
export const selectExactRelationships = (
  relationships: IRepositoryRelationship[],
  changedPath: string,
): IRepositoryRelationship[] =>
  relationships.filter((relationship) => relationship.affectedBy.includes(changedPath));
