const { test, expect } = require('@playwright/test');

const questions = Array.from({ length: 10 }, (_, index) => {
  const number = index + 1;
  return {
    id: 'manual-e2e-' + number,
    class: 'Class 1',
    question: 'What is ' + number + ' + 10?',
    type: 'single_select',
    options: { A: String(number + 10), B: String(number + 11) },
    correctAnswer: 'A',
    explanation: 'Add ten to the first number.',
  };
});
const catalogue = {
  title: 'Manual E2E quiz',
  course: 'Manual E2E quiz',
  schemaVersion: '1.3',
  questions,
};

test('import a ten-question quiz, submit seven correct answers, and review three mistakes', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('button', { name: 'Start learning', exact: true })).toBeEnabled();

  const chooserPromise = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Load your own catalogue' }).click();
  const chooser = await chooserPromise;
  await chooser.setFiles({
    name: 'manual-e2e-quiz.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(catalogue)),
  });
  await expect(page.locator('#catalogue-label')).toContainText('manual-e2e-quiz.json');
  await expect(page.locator('#available-count')).toHaveText('10');

  await page.getByRole('button', { name: /Exam Results at the end/ }).click();
  await page.getByLabel('Questions per round').selectOption('10');
  await page.getByRole('button', { name: 'Start exam', exact: true }).click();

  const quiz = page.locator('#quiz-view');
  const results = page.locator('#results-view');
  const visited = new Set();
  const mistakes = new Map();

  for (let position = 1; position <= questions.length; position++) {
    await expect(quiz.locator('#question-counter')).toHaveText(position + ' / 10');
    const title = await quiz.getByRole('heading', { level: 1 }).textContent();
    const question = questions.find(entry => entry.question === title);
    expect(question, 'The question should belong to the imported catalogue').toBeDefined();
    expect(visited.has(title), 'Each question should appear once').toBe(false);
    visited.add(title);

    const wrong = [2, 5, 8].includes(position);
    const answer = question.options[wrong ? 'B' : question.correctAnswer];
    if (wrong) mistakes.set(title, { answer, correct: question.options[question.correctAnswer] });

    const choice = quiz.locator('label').filter({
      has: page.getByText(answer, { exact: true }),
    }).getByRole('radio');
    await choice.check();
    await expect(choice).toBeChecked();
    await expect(quiz.locator('#feedback')).toBeHidden();
    await expect(results).toBeHidden();
    await quiz.getByRole('button', {
      name: position === questions.length ? 'See results' : 'Next question',
      exact: true,
    }).click();
  }

  await expect(quiz).toBeHidden();
  await expect(results.getByRole('heading', { name: 'See what you know.' })).toBeVisible();
  await expect(results.locator('#result-fraction')).toHaveText('7 of 10 correct');
  await expect(results.locator('#result-percent')).toHaveText(/^70\s*%$/);

  const reviews = results.locator('#result-review details');
  await expect(reviews).toHaveCount(10);
  await expect(reviews.locator('.review-result.wrong')).toHaveCount(3);
  for (const question of questions) {
    const review = reviews.filter({ hasText: question.question });
    const mistake = mistakes.get(question.question);
    await expect(review.locator('.review-result')).toHaveText(mistake ? 'Review' : 'Correct');
    if (mistake) {
      await review.locator('summary').click();
      await expect(review.getByText('Your answer: ' + mistake.answer, { exact: true })).toBeVisible();
      await expect(review.getByText('Correct answer: ' + mistake.correct, { exact: true })).toBeVisible();
    }
  }

  await results.getByRole('button', { name: 'Retry mistakes' }).click();
  await expect(quiz.locator('#question-counter')).toHaveText('1 / 3');
  const retryTitle = await quiz.getByRole('heading', { level: 1 }).textContent();
  expect(mistakes.has(retryTitle)).toBe(true);
});
