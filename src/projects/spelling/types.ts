export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type SpellingWord = {
  word: string;
  /** Zero-based index of the tricky letter to highlight in the word */
  highlightIndex?: number;
};

export type SpellingLessonProps = {
  lessonTitle: string;
  words: SpellingWord[];
};
