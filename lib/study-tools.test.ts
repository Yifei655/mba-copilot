import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greeting, STUDY_TOOLS, studyPrompt } from './study-tools.ts';

test('a study tool asks about the typed topic, or the main ideas', () => {
  const [quiz] = STUDY_TOOLS;
  assert.match(studyPrompt(quiz, '  pricing '), /^Quiz me on pricing from my documents\./);
  assert.match(studyPrompt(quiz, '   '), /^Quiz me on the main ideas from my documents\./);
});

test('the greeting uses the name when there is one', () => {
  assert.equal(greeting(' Sam '), 'Ready for launch, Sam?');
  assert.equal(greeting(''), 'Ready for launch?');
});
