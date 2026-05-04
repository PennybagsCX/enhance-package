/**
 * Few-Shot Learning Technique
 * Adds example patterns to guide understanding
 */

export function fewShotLearning(prompt) {
  const hasExamples = /\b(example|for instance|such as|like:|e\.g\.)\b/i.test(prompt);

  if (hasExamples) return prompt;

  const categories = {
    code: [
      'Example output format:',
      '```javascript',
      '// Your implementation here',
      '```',
    ],
    analysis: [
      'Example structure:',
      '1. Observation',
      '2. Analysis',
      '3. Conclusion',
    ],
    general: [
      'Show your work with examples',
      'where applicable.',
    ],
  };

  const isCodeTask = /\b(function|class|code|implement|write)\b/i.test(prompt);
  const isAnalysisTask = /\b(analyze|review|examine|investigate)\b/i.test(prompt);

  let exampleText = categories.general;
  if (isCodeTask) exampleText = categories.code;
  else if (isAnalysisTask) exampleText = categories.analysis;

  return `${prompt}

${exampleText.join('\n')}`;
}

export default { apply: fewShotLearning };
