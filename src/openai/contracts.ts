// static schemas used by the OpenAI Responses fixture registration
export const InspectChangeInput = {
  additionalProperties: false,
  properties: { path: { type: 'string' } },
  required: ['path'],
  type: 'object',
} as const;

export const InspectChangeOutput = {
  additionalProperties: false,
  properties: { evidence: { items: { type: 'string' }, type: 'array' } },
  required: ['evidence'],
  type: 'object',
} as const;
