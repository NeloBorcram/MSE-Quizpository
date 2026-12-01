import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { exportCourse, previewContribution, packageContribution, fingerprint, coverage, validateCourse, newCourseMetadata, inferChapters } from '../contribution-core.mjs';
import { planContribution } from '../../../scripts/contribution-store.mjs';
import { approvalDecision } from '../../../scripts/approval-policy.mjs';
const root=new URL('../../../',import.meta.url);
const bank=JSON.parse(await readFile(new URL('question-banks/advanced-software-engineering/advanced_software_engineering_quiz_bank_verified.json',root),'utf8'));
const seed=structuredClone(bank.questions[0]);
// Independent fixtures must not inherit the published question's correction history.
delete seed.revisionHistory;
const q=(id,question='How does this distinct example behave?')=>({...structuredClone(seed),id,question});
const course={id:'test-course',title:'Test course',chapters:[{id:'Class 2',title:'Architecture'}],topics:[]};
const snapshot=()=>[q('test-1','How does the first original example behave?'),q('test-2','Why does another independent scenario change?')];

test('complete edited bank becomes additions and explicit corrections; omission never deletes',async()=>{
 const old=snapshot();const exported=await exportCourse(course,old);
 exported.questions=[{...old[0],explanation:'Corrected with evidence'},q('test-3','What is the brand new learning objective?')];
 const p=await previewContribution(course,old,exported);
 assert.deepEqual(p.operations.map(o=>o.action),['correct','add']);assert.equal(p.operations[0].selected,false);assert.equal(p.operations[1].selected,true);
 p.operations[0].selected=true;p.operations[0].reason='The source defines a different behavior';
 assert.equal(packageContribution(p,'Add one question and correct an explanation').operations.length,2);
 assert.match(p.warnings.join(' '),/omitted/);
});
test('unchanged old snapshot cannot overwrite a newer published correction',async()=>{
 const old=snapshot(),exported=await exportCourse(course,old);const current=[{...old[0],explanation:'Newer correction from another contributor'},old[1]];
 const p=await previewContribution(course,current,exported);assert.equal(p.operations.length,0);assert.equal(p.conflicts.length,0);assert.match(p.warnings.join(' '),/newer published/);
});
test('both sides changing the same question causes an explicit conflict',async()=>{
 const old=snapshot(),exported=await exportCourse(course,old);exported.questions[0].explanation='My different proposed change';
 const p=await previewContribution(course,[{...old[0],explanation:'Someone else changed it'},old[1]],exported);assert.equal(p.conflicts.length,1);assert.throws(()=>packageContribution(p,'A detailed contribution summary'),/conflicts/);
});
test('shuffled option IDs do not conceal duplicates or conflicting semantic keys',async()=>{
 const old=snapshot();const copied={...old[0],id:'copy',options:{A:old[0].options.B,B:old[0].options.A,C:old[0].options.D,D:old[0].options.C},correctAnswer:'A'};
 const p=await previewContribution(course,old,[copied]);assert.match(p.errors.join(' '),/duplicate.*conflicting semantic/i);
});
test('corrections require selection and a reason; deletion operations are rejected',async()=>{
 const old=snapshot();const p=await previewContribution(course,old,[{...old[0],explanation:'Changed explanation'}]);assert.throws(()=>packageContribution(p,'A detailed correction request'),/Select/);p.operations[0].selected=true;assert.throws(()=>packageContribution(p,'A detailed correction request'),/reason/);
 const bad=await previewContribution(course,old,{format:'peatale-contribution-v1',courseId:course.id,operations:[{action:'delete',question:old[0]}]});
 // Unchanged rows may be ignored, but can never become deletion operations.
 assert.equal(bad.operations.length,0);
});
test('coverage is relative to declared topics and never promises completeness',()=>{
 assert.equal(coverage(course,snapshot()).declaredTopics,0);assert.match(coverage(course,snapshot()).note,/cannot be estimated/);
 const c={...course,topics:[{id:'one',title:'Modularity'},{id:'two',title:'Testing'}]};const result=coverage(c,[{...seed,topicIds:['one']}]);assert.equal(result.topicsRepresented,1);assert.deepEqual(result.missingTopics,['Testing']);assert.match(result.note,/not proof/);
});
test('course IDs cannot choose arbitrary repository paths',()=>{
 assert.throws(()=>validateCourse({...course,id:'../workflows'}));assert.throws(()=>validateCourse({...course,id:'x/another'}));
});
test('server rejects a crafted stale correction even without the preview UI',async()=>{
 const old=snapshot();const registry={courses:[{...course,banks:[{kind:'verified',file:'question-banks/test-course/test_verified.json'}],comprehensive:'question-banks/test-course/test_comprehensive.json'}]};
 const read=async p=>p==='courses.json'?registry:{...bank,course:course.title,questions:old};
 await assert.rejects(()=>planContribution(read,{format:'peatale-contribution-v1',courseId:course.id,summary:'Correct this answer',operations:[{action:'correct',baseHash:'stale',reason:'The source proves this',question:{...old[0],explanation:'Changed'}}]}),/stale/);
});
test('new course plans only whitelisted data files and builds the exact union',async()=>{
 const added=q('new-1','What is the first objective of this new course?');const payload={format:'peatale-contribution-v1',courseId:course.id,newCourse:course,summary:'Add a new course with a sourced question',operations:[{action:'add',question:added}]};
 const plan=await planContribution(async p=>{assert.equal(p,'courses.json');return{courses:[]};},payload,{author:'student'});
 assert.equal(plan.added,1);assert.equal(plan.corrected,0);for(const path of plan.files.keys())assert.ok(path==='courses.json'||path.startsWith('question-banks/test-course/'));
 const combined=JSON.parse(plan.files.get('question-banks/test-course/test_course_quiz_bank_comprehensive.json'));assert.deepEqual(combined.questions,[added]);
});
test('server correction preserves history and unrelated questions',async()=>{
 const old=snapshot(),entry={...course,banks:[{kind:'verified',file:'question-banks/test-course/test_verified.json'}],comprehensive:'question-banks/test-course/test_comprehensive.json'};
 const read=async p=>p==='courses.json'?{courses:[entry]}:{...bank,course:course.title,questions:old};
 const next={...old[0],explanation:'The corrected explanation'};
 const plan=await planContribution(read,{format:'peatale-contribution-v1',courseId:course.id,summary:'Correct the sourced explanation',operations:[{action:'correct',baseHash:await fingerprint(old[0]),question:next,reason:'The lecture explicitly states otherwise',evidence:'Lecture page 7'}]},{author:'student'});
 const combined=JSON.parse(plan.files.get(entry.comprehensive));assert.equal(combined.questions.length,2);assert.deepEqual(combined.questions.find(q=>q.id==='test-2'),old[1]);assert.deepEqual(combined.questions.find(q=>q.id==='test-1').revisionHistory[0].previous,old[0]);
});

const approval=()=>({repo:'Owner/repo',pull:{state:'open',draft:false,user:{login:'github-actions[bot]'},head:{sha:'current',ref:'contribution/issue-12',repo:{full_name:'Owner/repo'}},base:{ref:'main'},changed_files:2},reviews:[{user:{login:'Owner'},state:'APPROVED',commit_id:'current'}],statuses:[{context:'catalogue-proposal',state:'success',creator:{login:'github-actions[bot]'}}],files:[{filename:'courses.json'},{filename:'question-banks/test-course/test.json'}]});
test('only an owner-approved current revision with trusted checks can auto-merge',()=>assert.equal(approvalDecision(approval()).allowed,true));
test('another contributor or a stale approval cannot authorize publication',()=>{
 const other=approval();other.reviews[0].user.login='someone-else';assert.equal(approvalDecision(other).allowed,false);
 const stale=approval();stale.reviews[0].commit_id='old';assert.equal(approvalDecision(stale).allowed,false);
 const revoked=approval();revoked.reviews.push({user:{login:'Owner'},state:'CHANGES_REQUESTED',commit_id:'current'});assert.equal(approvalDecision(revoked).allowed,false);
});
test('code changes, untrusted statuses and unrelated PRs never auto-merge',()=>{
 const code=approval();code.files.push({filename:'.github/workflows/evil.yml'});assert.equal(approvalDecision(code).allowed,false);
 const fake=approval();fake.statuses[0].creator.login='someone-else';assert.equal(approvalDecision(fake).allowed,false);
 const human=approval();human.pull.user.login='Owner';assert.equal(approvalDecision(human).allowed,false);
});

const chapterTitles = ['Usability foundations', 'Planning usability tests', 'Conducting usability tests', 'Evaluating results', 'Accessibility testing'];
for (const format of ['chapter', 'class']) {
 for (const labels of ['number', 'chapter-label', 'class-label', 'description', 'title-alias']) {
  test(`new usat course: 67 additions cover five chapters via ${format} (${labels})`, async () => {
   const metadata = { id: 'usat', title: 'Usability and Accessibility Testing', chapters: chapterTitles.map((title, i) => ({ id: `Class ${i + 1}`, title })), topics: [] };
   const questions = Array.from({ length: 67 }, (_, i) => {
    const n = i % 5 + 1;
    const value = { number: n, 'chapter-label': ` Chapter ${n} `, 'class-label': `class ${n}`, description: chapterTitles[n - 1], 'title-alias': `external-${n}` }[labels];
    const question = q(`usat-permanent-${i + 1}`, `Which behavior belongs to distinct catalogue scenario ${i + 1}?`);
    delete question.chapter; delete question.class; delete question.chapterTitle; delete question.classTitle;
    return { ...question, [format]: value, [`${format}Title`]: chapterTitles[n - 1] };
   });
   const original = structuredClone(questions);
   const preview = await previewContribution(metadata, [], { schemaVersion: '1.3', course: metadata.title, questions });
   assert.deepEqual(preview.errors, []);
   assert.equal(preview.operations.length, 67);
   assert.ok(preview.operations.every(op => op.action === 'add'));
   assert.equal(preview.coverage.questionCount, 67);
   assert.equal(preview.coverage.chaptersRepresented, 5);
   assert.equal(preview.coverage.declaredChapters, 5);
   assert.deepEqual(preview.coverage.undeclaredChapters, []);
   assert.match(preview.coverage.note, /completeness cannot be estimated/);
   const payload = { ...packageContribution(preview, 'Add sourced USAT catalogue'), newCourse: metadata };
   const plan = await planContribution(async path => { assert.equal(path, 'courses.json'); return { schemaVersion: '1.0', courses: [] }; }, payload);
   assert.equal(plan.added, 67); assert.equal(plan.corrected, 0);
   assert.equal(plan.preview.coverage.chaptersRepresented, 5);
   const registry = JSON.parse(plan.files.get('courses.json'));
   assert.deepEqual(registry.courses[0].chapters, metadata.chapters);
   assert.deepEqual(registry.courses[0].topics, []);
   assert.equal(registry.courses[0].id, 'usat');
   assert.equal(registry.courses[0].title, metadata.title);
   const union = JSON.parse(plan.files.get(plan.course.comprehensive));
   assert.deepEqual(union.questions, original);
   assert.deepEqual(questions, original);
   assert.equal(union.source.derivedFrom.reduce((sum, bank) => sum + bank.questionCount, 0), 67);
   for (const entry of registry.courses[0].banks) {
    const source = JSON.parse(plan.files.get(entry.file));
    assert.equal(source.schemaVersion, '1.3');
    assert.equal(source.course, metadata.title);
    assert.deepEqual(source.questions, original.filter(question => question.questionStatus === entry.kind));
   }
  });
 }
}

test('chapter aliases use the same precedence in import, validation and coverage', async () => {
 const { normalizeCatalogue } = await import('../quiz-core.mjs');
 const question = { ...q('dual'), chapter: ' Chapter 2 ', chapterTitle: 'Descriptive title', class: '', classTitle: 'Legacy title' };
 const preview = await previewContribution(course, [], [question]);
 assert.deepEqual(preview.errors, []);
 assert.equal(preview.coverage.chaptersRepresented, 1);
 assert.equal(normalizeCatalogue([question])[0].class, 'Class 2');
 assert.equal(normalizeCatalogue([question])[0].classTitle, 'Descriptive title');
 assert.deepEqual(preview.operations[0].question, question);
});

test('unmatched and ambiguous chapters do not inflate representation', () => {
 const metadata = { ...course, chapters: [{ id: 'Class 1', title: 'Repeated' }, { id: 'Class 2', title: 'Repeated' }, { id: 'Class 3', title: 'Unique' }] };
 const result = coverage(metadata, [{ chapter: 'Repeated' }, { chapter: 'Chapter 1' }, { class: 1 }, { chapter: 'Unknown' }, { chapter: 'Unique' }]);
 assert.equal(result.chaptersRepresented, 2);
 assert.deepEqual(result.undeclaredChapters, ['Repeated', 'Unknown']);
 assert.throws(() => validateCourse({ ...course, chapters: [{ id: 'Class 1', title: 'A' }, { id: 'Chapter 1', title: 'B' }] }), /Duplicate chapter/);
});

test('coverage counts pending additions and corrections while retaining omitted published questions', async () => {
 const metadata = { ...course, chapters: [1, 2, 3].map(n => ({ id: `Class ${n}`, title: `Title ${n}` })) };
 const current = [{ ...q('retained', 'What is retained?'), chapter: 1 }, { ...q('corrected', 'What is corrected?'), chapter: 1 }];
 const preview = await previewContribution(metadata, current, [{ ...current[1], chapter: 2 }, { ...q('added', 'What is added?'), chapter: 3 }]);
 assert.deepEqual(preview.operations.map(op => op.action), ['correct', 'add']);
 assert.equal(preview.coverage.chaptersRepresented, 3);
 assert.equal(preview.coverage.questionCount, 3);
});

for (const format of ['chapter', 'class']) {
 test(`infer new-course chapters from 67 questions using ${format} fields`, async () => {
  const questions = Array.from({ length: 67 }, (_, i) => {
   const question = q(`usat-inferred-${i + 1}`, `Which inferred scenario has index ${i + 1}?`);
   delete question.class; delete question.classTitle;
   return { ...question, [format]: `Chapter ${i % 5 + 1}`, [`${format}Title`]: chapterTitles[i % 5] };
  });
  const empty = { id: 'usat', title: 'Usability testing', chapters: [], topics: [] };
  const input = { schemaVersion: '1.3', course: empty.title, questions };
  const metadata = newCourseMetadata(empty, input);
  assert.deepEqual(metadata.chapters, chapterTitles.map((title, i) => ({ id: `Class ${i + 1}`, title })));
  assert.deepEqual(empty.chapters, []);
  assert.deepEqual(metadata.topics, []);
  const preview = await previewContribution(metadata, [], input);
  assert.equal(preview.coverage.chaptersRepresented, 5);
  assert.equal(preview.coverage.declaredChapters, 5);
  assert.equal(preview.operations.length, 67);
  const payload = { ...packageContribution(preview, 'Add a catalogue with inferred chapters'), newCourse: empty };
  const plan = await planContribution(async () => ({ courses: [] }), payload);
  assert.equal(plan.added, 67);
  assert.equal(plan.preview.coverage.chaptersRepresented, 5);
  assert.deepEqual(JSON.parse(plan.files.get('courses.json')).courses[0].chapters, metadata.chapters);
  assert.deepEqual(JSON.parse(plan.files.get(plan.course.comprehensive)).questions, questions);
 });
}

test('inference retains descriptive labels, rejects conflicting titles and never fills an explicit inventory', () => {
 assert.deepEqual(inferChapters([{ chapter: 'Planning' }, { class: 'Planning' }, { chapter: 2, chapterTitle: 'Evaluation' }, { class: 'Class 2' }]), [{ id: 'Planning', title: 'Planning' }, { id: 'Class 2', title: 'Evaluation' }]);
 assert.throws(() => inferChapters([{ chapter: 1, chapterTitle: 'First' }, { class: 'Chapter 1', classTitle: 'Other' }]), /Conflicting titles/);
 const explicit = { ...course, chapters: [1, 2].map(n => ({ id: `Class ${n}`, title: `Title ${n}` })) };
 const input = { questions: [{ chapter: 1 }], courseMetadata: { chapters: [{ id: 'Class 3', title: 'Uploaded' }] } };
 assert.deepEqual(newCourseMetadata(explicit, input).chapters, explicit.chapters);
 assert.equal(coverage(newCourseMetadata(explicit, input), input.questions).chaptersRepresented, 1);
 assert.equal(coverage(newCourseMetadata(explicit, input), input.questions).declaredChapters, 2);
 const uploaded = newCourseMetadata({ ...course, chapters: [] }, input);
 assert.deepEqual(uploaded.chapters, input.courseMetadata.chapters);
 assert.throws(() => newCourseMetadata(course, { courseMetadata: { id: 'wrong' } }), /different course ID/);
});

test('build emits correct registry metadata and downloads for an inferred 67-question new course', async () => {
 const directory = await mkdtemp(path.join(tmpdir(), 'peatale-course-'));
 try {
  // Run the real build in an isolated repository; never register a fixture in production.
  await cp(new URL('apps/quiz/', root), path.join(directory, 'apps/quiz'), { recursive: true, filter: source => !source.split(path.sep).includes('dist') });
  await cp(new URL('docs/', root), path.join(directory, 'docs'), { recursive: true });
  const questions = Array.from({ length: 67 }, (_, i) => {
   const question = q(`usat-build-${i + 1}`, `Which build fixture scenario has index ${i + 1}?`);
   delete question.class; delete question.classTitle;
   return { ...question, chapter: i % 5 + 1, chapterTitle: chapterTitles[i % 5] };
  });
  const metadata = { id: 'usat', title: 'Usability and Accessibility Testing', chapters: [], topics: [] };
  const plan = await planContribution(async () => ({ courses: [] }), {
   format: 'peatale-contribution-v1', courseId: 'usat', newCourse: metadata,
   summary: 'Add an inferred USAT catalogue', operations: questions.map(question => ({ action: 'add', question }))
  });
  for (const [file, content] of plan.files) {
   const destination = path.join(directory, file);
   await mkdir(path.dirname(destination), { recursive: true });
   await writeFile(destination, content);
  }
  await promisify(execFile)(process.execPath, ['apps/quiz/scripts/build.mjs'], { cwd: directory });
  const manifest = JSON.parse(await readFile(path.join(directory, 'apps/quiz/dist/data/catalogues.json'), 'utf8'));
  const built = manifest.courses[0];
  assert.equal(built.id, 'usat'); assert.equal(built.title, metadata.title);
  assert.equal(built.questionCount, 67);
  assert.deepEqual(built.chapters, chapterTitles.map((title, i) => ({ id: `Class ${i + 1}`, title })));
  assert.equal(built.coverage.chaptersRepresented, 5);
  assert.equal(built.coverage.declaredChapters, 5);
  assert.equal(built.coverage.declaredTopics, 0);
  assert.match(built.coverage.note, /completeness cannot be estimated/);
  const download = JSON.parse(await readFile(path.join(directory, 'apps/quiz/dist/data', built.download), 'utf8'));
  assert.deepEqual(download.questions, questions);
  assert.deepEqual(Object.keys(download.contributionBase.questionHashes), questions.map(question => question.id));
 } finally {
  await rm(directory, { recursive: true, force: true });
 }
});
