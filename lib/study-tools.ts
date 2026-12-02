/** One-click study modes. Each turns an optional topic into a question for the copilot. */
export const STUDY_TOOLS = [
  {
    id: 'quiz',
    label: 'Quiz me',
    blurb: 'Three questions, answers after you try',
    prompt: (topic: string) =>
      `Quiz me on ${topic} from my documents. Ask three questions, then wait for my answers before giving yours.`,
  },
  {
    id: 'simple',
    label: 'Explain simply',
    blurb: 'Plain words and one example',
    prompt: (topic: string) =>
      `Explain ${topic} from my documents in plain words, with one concrete business example.`,
  },
  {
    id: 'terms',
    label: 'Key terms',
    blurb: 'A short glossary to review',
    prompt: (topic: string) =>
      `List the key terms about ${topic} in my documents, each with a one-line definition.`,
  },
  {
    id: 'case',
    label: 'Case prep',
    blurb: 'Issue, options and trade-offs',
    prompt: (topic: string) =>
      `Help me prepare to discuss ${topic} in class, using my documents: the core issue, the options, the trade-offs and a likely cold-call question.`,
  },
] as const;

export type StudyTool = (typeof STUDY_TOOLS)[number];

/** The question a study tool sends: about what the student typed, or the main ideas. */
export function studyPrompt(tool: StudyTool, typed: string): string {
  return tool.prompt(typed.trim() || 'the main ideas');
}

/** The welcome headline, using the student's name when they've given one. */
export function greeting(name: string): string {
  const trimmed = name.trim();
  return trimmed ? `Ready for launch, ${trimmed}?` : 'Ready for launch?';
}
