
export interface PeaceFigure {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  keyWork: string;
}

export interface PeaceMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export enum SectionType {
  INTRO = 'intro',
  DEFINITION = 'definition',
  RELIGION = 'religion',
  SYMBOLS = 'symbols',
  FIGURES = 'figures',
  NARRATIVES = 'narratives',
  ABSENT_PEACE = 'absent_peace',
  GEMINI = 'gemini'
}
