import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { exportCourse, previewContribution, packageContribution, fingerprint, coverage, validateCourse } from '../contribution-core.mjs';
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
