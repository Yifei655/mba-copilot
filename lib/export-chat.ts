import type { Message } from '../app/types.ts';

const pad = (n: number): string => String(n).padStart(2, '0');

const day = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** The name of the downloaded file, dated with the student's local day. */
export function notesFilename(date: Date): string {
  return `study-notes-${day(date)}.md`;
}

/** A chat as Markdown study notes: each question, its answer and the documents it drew on. */
export function chatToMarkdown(messages: Message[], date: Date): string {
  const sections = messages.map(({ role, content, sources }) => {
    if (role === 'user') return `## Question\n\n${content}`;
    const names = [...new Set((sources ?? []).map((source) => source.filename))];
    const used = names.length ? `\n\n**Sources used:**\n\n${names.map((n) => `- ${n}`).join('\n')}` : '';
    return `### Answer\n\n${content}${used}`;
  });
  return [`# MBA Copilot study notes (${day(date)})`, ...sections].join('\n\n') + '\n';
}
