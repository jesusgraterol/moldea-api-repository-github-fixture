import OpenAIClient from 'openai';

import { inspectChangeTool } from './inspect-change.js';
import { loadAssuranceReviewerInstruction } from './instructions.js';

const client = new OpenAIClient();

/**
 * Defines the fixture's directly inspectable Responses integration.
 * @returns A promise resolving to the provider response if this fixture code is explicitly executed.
 */
export const assuranceReviewer = async () =>
  client.responses.create({
    model: 'gpt-5',
    instructions: loadAssuranceReviewerInstruction(),
    input: 'Review the selected repository change.',
    tools: [inspectChangeTool],
  });
