// Generated from typed state-transition annotations. Do not edit by hand.
import test from 'node:test';
import assert from 'node:assert/strict';
import { isCorrect } from '../../../../apps/quiz/quiz-core.mjs';

test("V1-MT-01", () => {
  const input = {
  "question": {
    "correctAnswers": [
      "A",
      "C"
    ]
  },
  "selected": [
    "C",
    "A"
  ]
};
  assert.equal(isCorrect(input.question, input.selected), true);
});

test("V1-MT-02", () => {
  const input = {
  "question": {
    "correctAnswers": [
      "A",
      "C"
    ]
  },
  "selected": [
    "A"
  ]
};
  assert.equal(isCorrect(input.question, input.selected), false);
});
