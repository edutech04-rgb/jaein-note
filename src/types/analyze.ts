export interface Problem {
  question: string;
  options?: string[];
  answer: string;
  explanation?: string;
}

export interface FillInBlank {
  sentence: string;
  answer: string;
}

export interface AnalyzeResult {
  topic: string;
  concepts: string[];
  problems: Problem[];
  fillInBlanks: FillInBlank[];
}
