import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chatToMarkdown, notesFilename } from './export-chat.ts';

const date = new Date(2026, 0, 5);

test('the file is named after the day', () => {
  assert.equal(notesFilename(date), 'study-notes-2026-01-05.md');
});

test('questions, answers and each source document once', () => {
  const source = { text: 'x', score: 0.5, filename: 'syllabus.pdf', document_id: '1' };
  assert.equal(
    chatToMarkdown(
      [
        { role: 'user', content: 'How is the grade set?' },
        { role: 'assistant', content: 'By two exams.', sources: [source, source] },
      ],
      date,
    ),
    '# MBA Copilot study notes (2026-01-05)\n\n## Question\n\nHow is the grade set?\n\n' +
      '### Answer\n\nBy two exams.\n\n**Sources used:**\n\n- syllabus.pdf\n',
  );
});
