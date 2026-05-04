/**
 * TypeScript type definitions for !Enhance
 */

export interface EnhancementConfig {
  triggers?: string[];
  enabledStages?: StageName[];
  output?: {
    format?: 'boxed' | 'json' | 'markdown' | 'plain';
    saveToFile?: boolean;
    savePath?: string;
    includeOriginal?: boolean;
  };
  execution?: {
    autoExecute?: boolean;
    requireConfirmation?: boolean;
  };
  strictMode?: boolean;
  enableIteration?: boolean;
  includeOriginal?: boolean;
  presetName?: string;
}

export type StageName =
  | 'context'
  | 'intent'
  | 'structure'
  | 'techniques'
  | 'application'
  | 'verification'
  | 'explanation'
  | 'iteration';

export interface TechniqueName {
  chainOfThought?: string;
  taskDecomposition?: string;
  fewShotLearning?: string;
  reactFramework?: string;
  structuredOutputs?: string;
}

export interface EnhancementContext {
  project?: {
    type?: string;
    path?: string;
  };
  techStack?: string[];
  rules?: {
    source?: string;
    exists?: boolean;
  };
}

export interface EnhancementResult {
  original?: string;
  enhanced: string;
  improvements: string[];
  stages: StageResult[];
  metadata: {
    duration: number;
    timestamp: string;
    config: string;
  };
}

export interface StageResult {
  name: string;
  success: boolean;
  changes?: any;
}

export class EnhancementEngine {
  constructor(config?: EnhancementConfig);
  enhance(prompt: string, context?: EnhancementContext): Promise<EnhancementResult>;
}

export function enhance(
  prompt: string,
  options?: {
    config?: EnhancementConfig | string;
    context?: EnhancementContext;
  }
): Promise<EnhancementResult>;

export function loadConfig(options?: {
  configFile?: string;
  preset?: string;
}): EnhancementConfig;

export function validateConfig(config: EnhancementConfig): {
  valid: boolean;
  errors: string[];
};

export const techniques: {
  chainOfThought(prompt: string): string;
  taskDecomposition(prompt: string): string;
  fewShotLearning(prompt: string): string;
};

export const presets: {
  default(): Promise<EnhancementConfig>;
  aggressive(): Promise<EnhancementConfig>;
  passive(): Promise<EnhancementConfig>;
};

export function quickEnhance(
  prompt: string,
  options?: EnhancementConfig
): Promise<EnhancementResult>;
