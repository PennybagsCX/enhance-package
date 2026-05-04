/**
 * Chain-of-Thought Technique
 * Adds stepwise reasoning guidance to prompts
 */

export function chainOfThought(prompt) {
  const indicators = [
    'think step by step',
    'let\'s think',
    'reasoning:',
    'step 1:',
    'first,',
  ];

  const hasCoT = indicators.some(i =>
    prompt.toLowerCase().includes(i.toLowerCase())
  );

  if (hasCoT) return prompt;

  return `${prompt}

Think step-by-step:
1. First, analyze what is being asked
2. Then, identify the key components
3. Next, work through each component systematically
4. Finally, verify your answer before responding`;
}

export default { apply: chainOfThought };
