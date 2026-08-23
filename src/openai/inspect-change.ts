import { InspectChangeInput, InspectChangeOutput } from './contracts.js';

/**
 * Returns deterministic fixture evidence for one selected changed path.
 * @param path The selected repository-root changed path.
 * @returns The fixture evidence associated with the path.
 */
export const inspectChange = async (path: string): Promise<{ evidence: string[] }> => ({
  evidence: [`Selected ${path}`],
});

// OpenAI function-tool registration inspected by the runtime adapter
export const inspectChangeTool = {
  type: 'function',
  name: 'inspect_change',
  description:
    'Inspects one selected changed file and returns source-grounded behavioral evidence.',
  parameters: InspectChangeInput,
  strict: true,
  output_schema: InspectChangeOutput,
} as const;
