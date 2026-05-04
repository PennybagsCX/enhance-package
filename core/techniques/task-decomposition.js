/**
 * Task Decomposition Technique
 * Breaks complex tasks into manageable steps
 */

export function taskDecomposition(prompt) {
  const indicators = [
    'step 1',
    'phase 1',
    'first,',
    'break down',
    'task list',
  ];

  const hasDecomposition = indicators.some(i =>
    prompt.toLowerCase().includes(i.toLowerCase())
  );

  if (hasDecomposition) return prompt;

  const taskPatterns = [
    /create a|build a|implement a|write a/i,
    /fix|debug|resolve/i,
    /refactor|restructure/i,
    /analyze|review|examine/i,
  ];

  const isTask = taskPatterns.some(p => p.test(prompt));

  if (!isTask) return prompt;

  return `${prompt}

Break this down into clear steps:
□ Understand requirements
□ Plan the approach
□ Execute step by step
□ Verify the result`;
}

export default { apply: taskDecomposition };
