/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VerbConjugation {
  yo: string;
  tú: string;
  él: string;
  nosotros: string;
  vosotros: string;
  ellos: string;
}

export interface PastTenseData {
  id: string;
  name: string;
  armenianName: string;
  formula: string;
  armenianFormulaFormula: string;
  description: string;
  armenianDesc: string;
  usageRules: string[];
  armenianUsageRules: string[];
  endings: {
    ar: string[] | Record<string, string> | VerbConjugation;
    er_ir: string[] | Record<string, string> | VerbConjugation;
  };
  keyWords: string[];
  keyWordsArm: string[];
  examples: {
    spanish: string;
    armenian: string;
    explanation: string;
  }[];
  sampleVerb: {
    verb: string;
    translation: string;
    conjugation: VerbConjugation;
  };
}

export interface GameScore {
  gameId: string;
  highScore: number;
  completed: boolean;
  stars: number;
}

export type ActiveTab = 'lessons' | 'compare' | 'games' | 'tracker';
