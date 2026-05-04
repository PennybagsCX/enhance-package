/**
 * ReAct (Reasoning + Acting) Framework Technique
 * Adds thought-action-observation loop guidance
 */

export function reactFramework(prompt) {
  const hasReAct = /\b(thought:|action:|observation:)\b/i.test(prompt);

  if (hasReAct) return prompt;

  const isApplicable = /\b(analyze|debug|investigate|solve|fix)\b/i.test(prompt);

  if (!isApplicable) return prompt;

  return `${prompt}

Use the ReAct framework:
Thought: [Your reasoning about what to do]
Action: [The specific action to take]
Observation: [What you observed]
[Repeat as needed]`;
}

export default { apply: reactFramework };
