/**
 * Structured Outputs Technique
 * Defines clear response format and structure
 */

export function structuredOutputs(prompt) {
  const hasStructure = /\b(format:|output:|return as|in the form of)\b/i.test(prompt);

  if (hasStructure) return prompt;

  const formats = {
    code: '```language\nyour code here\n```',
    list: '- Item 1\n- Item 2\n- Item 3',
    table: '| Column 1 | Column 2 |\n|----------|----------|',
    json: '`{\n  "key": "value"\n}`',
  };

  let suggestedFormat = formats.list;

  if (/\b(function|class|code|implement)\b/i.test(prompt)) {
    suggestedFormat = formats.code;
  } else if (/\b(compare|versus|vs|difference)\b/i.test(prompt)) {
    suggestedFormat = formats.table;
  } else if (/\b(data|json|object)\b/i.test(prompt)) {
    suggestedFormat = formats.json;
  }

  return `${prompt}

Output format:
${suggestedFormat}`;
}

export default { apply: structuredOutputs };
