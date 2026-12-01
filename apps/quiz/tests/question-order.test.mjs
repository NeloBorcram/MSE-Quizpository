import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { orderQuestions, defaultQuestionOrder } from '../quiz-core.mjs';
const courses = [{ title: 'Z course', chapters: [{ id: 'Class 2' }, { id: 'Class 1' }] }, { title: 'A course', chapters: [] }];
const rows = [
 { id: 'a', course: 'A course', class: 'Class 1' },
 { id: 'b', course: 'Z course', class: 'Class 1' },
 { id: 'c', course: 'Z course', chapter: 'Chapter 2' },
 { id: 'd', course: 'Z course', class: '2' },
 { id: 'e', course: 'Z course', class: 'Class 1' },
];
const ids = items => items.map(q => q.id);
test('fully ordered follows registry chapters and stable source order; never mutates the pool', () => {
 assert.deepEqual(ids(orderQuestions(rows, 'ordered', courses)), ['c','d','b','e','a']);
 assert.deepEqual(ids(rows), ['a','b','c','d','e']);
 assert.deepEqual(ids(orderQuestions(rows, 'ordered', courses).slice(0, 3)), ['c','d','b']);
});
test('chapter mode randomizes within each ordered course/chapter, with no loss or duplication', () => {
 assert.deepEqual(ids(orderQuestions(rows, 'chapters', courses, () => 0)), ['d','c','e','b','a']);
 assert.deepEqual(ids(orderQuestions(rows, 'chapters', courses, () => 0.999)), ['c','d','b','e','a']);
});
test('random mode shuffles across chapter boundaries with injected randomness', () => {
 assert.deepEqual(ids(orderQuestions(rows, 'random', courses, () => 0)), ['b','c','d','e','a']);
 assert.deepEqual(ids(orderQuestions(rows, 'random', courses, () => 0.999)), ids(rows));
 assert.throws(() => orderQuestions(rows, 'unsupported'));
});
test('local imports use natural numbered chapter order; empty and single pools work', () => {
 const imported = [10,2,1].map(n => ({id: String(n), class: `Class ${n}`, course: 'Local'}));
 assert.deepEqual(ids(orderQuestions(imported, 'ordered')), ['1','2','10']);
 for (const order of ['random','chapters','ordered']) {
  assert.deepEqual(orderQuestions([], order), []);
  assert.deepEqual(orderQuestions(rows.slice(0,1), order), rows.slice(0,1));
 }
});
test('mode switches apply learning/exam defaults; current order reaches selection before the limit', async () => {
 assert.equal(defaultQuestionOrder('practice'), 'chapters');
 assert.equal(defaultQuestionOrder('exam'), 'random');
 const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
 const elements = new Map([['question-order',{value:'ordered'}], ['question-count',{value:'all'}], ['hide-answer-type',{checked:true}]]);
 const context = vm.createContext({ $: id => elements.get(id), orderQuestions, shuffled: x => [...x], courseRegistry: courses, mode:'practice', session:null, displayView(){}, renderQuestion(){}, Math, Number });
 vm.runInContext(source.slice(source.indexOf('function startSession('), source.indexOf('function referenceText(')) + '\nstartSession(' + JSON.stringify(rows.map(q => ({...q,options:[]}))) + ');',context);
 assert.deepEqual(Array.from(context.session.questions, q => q.id), ['c','d','b','e','a']);
 let handler;
 const button = {dataset:{mode:'exam'},classList:{toggle(){}},setAttribute(){},addEventListener(_, fn){handler=fn;}};
 const switches=vm.createContext({document:{querySelectorAll:()=>[button]}, $:id=>elements.get(id), defaultQuestionOrder, mode:'practice', updateSelection(){} });
 const line = source.split('\n').find(l=>l.startsWith("document.querySelectorAll('[data-mode]').forEach(button"));
 vm.runInContext(line,switches);handler();
 assert.equal(elements.get('question-order').value,'random');
 button.dataset.mode='practice';handler();assert.equal(elements.get('question-order').value,'chapters');
});

test('pre-answer chapter context never displays imported topic text that may reveal an answer', async () => {
 const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
 const line = source.split('\n').find(l => l.includes("$('question-class').textContent ="));
 const heading = {textContent:''};
 vm.runInNewContext(line, { $: () => heading, chapterLabel: x => x, q:{class:'Chapter 1',classTitle:'Methods',topic:'The correct answer is D'} });
 assert.equal(heading.textContent, 'Chapter 1 · Methods');
});
