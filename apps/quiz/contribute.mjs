import { getLanguage, setLanguage, translateDocument } from './i18n.mjs';
import { previewContribution, packageContribution, fingerprint, validateCourse } from './contribution-core.mjs';
if (location.protocol === 'http:' && !['localhost','127.0.0.1'].includes(location.hostname)) {
  const secure = new URL(location.href); secure.protocol = 'https:'; location.replace(secure.href);
  await new Promise(() => {});
}
try {
  const target = new URL(new URLSearchParams(location.search).get('returnTo') ?? './', location.href);
  if (target.hostname === location.hostname && target.port === location.port && ['http:','https:'].includes(target.protocol) && target.pathname === new URL('./', location.href).pathname) {
    target.search = ''; target.hash = '';
    document.querySelectorAll('a[href="./"]').forEach(a => { a.href = target.href; });
  }
} catch {}
const $ = id => document.getElementById(id);
const REPO = 'NeloBorcram/MSE-Quizpository';
const words = {
 en: { unchanged:'unchanged', rawJson:'Full JSON', enCoverage:'chapters represented', back:'Back to learning', eyebrow:'GROW THE QUESTION GARDEN',title:'Share what you learned.',intro:'Add weekly quiz questions, propose a correction, or start a new course. Everything is reviewed before publication.',guide:'Download authoring guide',template:'Download template',courseHeading:'1. Choose a course',course:'Course',courseTitle:'Course title',courseId:'Course ID (lowercase, with hyphens)',chapters:'Chapter titles (one per line, optional)',export:'Download current bank',report:'Report a problem on GitHub',baseline:'The current-bank download includes a version baseline. Keep it when editing so newer contributions cannot be overwritten accidentally.',changesHeading:'2. Prepare your changes',method:'Method',upload:'Upload new questions or an edited bank',correct:'Correct an existing question',jsonFile:'JSON bank or contribution file',uploadHelp:'Upload one question, several additions, a delta, or a full edited bank. Missing questions are always kept.',question:'Question',answerKey:'Proposed correct answers',explanation:'Proposed explanation',reason:'Why should this change?',evidence:'Supporting evidence (PDF page, citation or explanation)',advanced:'Advanced: edit the full question JSON',advancedHelp:'Use this for wording, option text or source changes. The answer selection and explanation above take precedence.',preview:'Preview changes',reviewHeading:'3. Review the proposal',reviewNotes:'Review notes and coverage',summary:'Short description of your contribution',publicNotice:'I understand that the contribution and source notes will be public on GitHub. I have permission to publish them.',prepare:'Prepare submission for the Pea',sendHeading:'4. Send to the Benevolent Pea',githubNotice:'This first version uses GitHub sign-in. Download the prepared file, continue to GitHub and attach it to the submission form. A bot will validate it and create a pull request for maintainer approval. Submitting does not publish your questions immediately.',downloadSubmission:'1. Download submission (.txt)',continue:'2. Continue on GitHub',attachmentHelp:"The .txt file contains JSON; GitHub supports attaching it to the form. Look for the bot’s View pull request link in your submitted issue. Do not attach full lecture PDFs or personal information.",downloadDelta:'Download the JSON delta instead',newCourse:'＋ Start a new course',select:'Select a course',before:'Published version',after:'Proposed version',add:'Addition',correction:'Correction',noChanges:'No changes to submit.',consent:'Confirm that the contribution may be published on GitHub.',chooseFile:'Choose a JSON file first.' },
 de: { unchanged:'unverändert', rawJson:'Vollständiges JSON', enCoverage:'Kapitel vertreten', back:'Zurück zum Lernen',eyebrow:'DER FRAGENGARTEN WÄCHST',title:'Teile, was du gelernt hast.',intro:'Ergänze Quizfragen, schlage eine Korrektur vor oder starte einen neuen Kurs. Vor der Veröffentlichung wird alles geprüft.',guide:'Anleitung herunterladen',template:'Vorlage herunterladen',courseHeading:'1. Kurs auswählen',course:'Kurs',courseTitle:'Kurstitel',courseId:'Kurs-ID (klein, mit Bindestrichen)',chapters:'Kapiteltitel (optional, einer pro Zeile)',export:'Aktuellen Katalog herunterladen',report:'Problem auf GitHub melden',baseline:'Der Download enthält einen Versionsstand. Behalte ihn beim Bearbeiten, damit neuere Beiträge nicht versehentlich überschrieben werden.',changesHeading:'2. Änderungen vorbereiten',method:'Methode',upload:'Neue Fragen oder bearbeiteten Katalog hochladen',correct:'Bestehende Frage korrigieren',jsonFile:'JSON-Katalog oder Beitragsdatei',uploadHelp:'Eine Frage, mehrere Ergänzungen, ein Delta oder ein kompletter bearbeiteter Katalog sind möglich. Fehlende Fragen bleiben erhalten.',question:'Frage',answerKey:'Vorgeschlagene richtige Antworten',explanation:'Vorgeschlagene Erklärung',reason:'Warum sollte das geändert werden?',evidence:'Belege (PDF-Seite, Quelle oder Begründung)',advanced:'Erweitert: vollständiges Fragen-JSON bearbeiten',advancedHelp:'Für Änderungen an Wortlaut, Optionen oder Quellen. Antwortauswahl und Erklärung oben haben Vorrang.',preview:'Änderungen ansehen',reviewHeading:'3. Vorschlag prüfen',reviewNotes:'Prüfhinweise und Themenabdeckung',summary:'Kurze Beschreibung deines Beitrags',publicNotice:'Mir ist bewusst, dass Beitrag und Quellenhinweise auf GitHub öffentlich werden. Ich darf sie veröffentlichen.',prepare:'Beitrag für die Erbse vorbereiten',sendHeading:'4. An die wohlwollende Erbse senden',githubNotice:'Diese erste Version nutzt die GitHub-Anmeldung. Lade die vorbereitete Datei herunter, öffne GitHub und hänge sie an das Formular an. Ein Bot prüft sie und erstellt einen Pull Request zur Freigabe. Die Fragen werden durch das Einreichen noch nicht veröffentlicht.',downloadSubmission:'1. Beitragsdatei herunterladen (.txt)',continue:'2. Weiter auf GitHub',attachmentHelp:'Die .txt-Datei enthält JSON und kann an das GitHub-Formular angehängt werden. Im eingereichten Issue erscheint der Pull-Request-Link des Bots. Keine vollständigen Vorlesungs-PDFs oder persönlichen Daten anhängen.',downloadDelta:'Stattdessen JSON-Delta herunterladen',newCourse:'＋ Neuen Kurs starten',select:'Kurs auswählen',before:'Veröffentlichte Version',after:'Vorgeschlagene Version',add:'Ergänzung',correction:'Korrektur',noChanges:'Keine Änderungen zum Einreichen.',consent:'Bestätige die öffentliche Veröffentlichung auf GitHub.',chooseFile:'Wähle zuerst eine JSON-Datei.' }
};
const m = k => words[getLanguage()][k] ?? words.en[k] ?? k;
let courses=[], current=[], selectedCourse=null, preview=null, prepared=null;
const cache=new Map();
function node(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;}
function translate(){translateDocument();document.querySelectorAll('[data-copy]').forEach(n=>n.textContent=m(n.dataset.copy));const newOption=$('contribution-course').querySelector('[value="new"]');if(newOption)newOption.textContent=m('newCourse');if(preview)renderPreview(false);}
function download(value,name){const blob=new Blob([typeof value==='string'?value:JSON.stringify(value,null,2)],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function courseInfo(){
 if($('contribution-course').value!=='new')return selectedCourse;
 if(courses.some(c=>c.id===$('new-id').value.trim()))throw Error('That course ID is already in use. Choose the existing course or a new ID.');
 return validateCourse({id:$('new-id').value.trim(),title:$('new-title').value.trim(),chapters:$('new-chapters').value.split('\n').map(s=>s.trim()).filter(Boolean).map((title,i)=>({id:`Class ${i+1}`,title})),topics:[]});
}
function issueLink(title,body,template){const url=new URL(`https://github.com/${REPO}/issues/new`);if(template)url.searchParams.set('template',template);url.searchParams.set('title',title);if(body)url.searchParams.set('body',body);return url.href;}
function updateProblemLink(){const q=$('contribution-method').value==='correct'?current.find(q=>q.id===$('correction-id').value):null;$('problem-link').href=issueLink(`[Question report] ${selectedCourse?.title ?? ''}${q?' · '+q.id:''}`,`Course: ${selectedCourse?.id ?? ''}\nQuestion: ${q?.id ?? ''}\n\nWhat seems wrong?\n\nSuggested correction or supporting evidence:\n`);}
async function chooseCourse(){
 preview=null;prepared=null;$('preview-section').hidden=true;$('submission-section').hidden=true;$('contribution-error').textContent='';
 const isNew=$('contribution-course').value==='new';$('new-course-fields').hidden=!isNew;$('existing-actions').hidden=isNew;$('baseline-note').hidden=isNew;$('contribution-method').querySelector('[value=correct]').disabled=isNew;
 if(isNew){selectedCourse=null;current=[];$('contribution-method').value='upload';updateMethod();return;}
 selectedCourse=courses.find(c=>c.id===$('contribution-course').value);if(!selectedCourse){current=[];return;}
 if(!cache.has(selectedCourse.id)){const r=await fetch('./data/'+selectedCourse.download,{cache:'no-cache'});if(!r.ok)throw Error('Could not load course.');cache.set(selectedCourse.id,await r.json());}
 current=cache.get(selectedCourse.id).questions;
 $('correction-id').replaceChildren();for(const q of current){const o=node('option',`${q.id} · ${q.question}`);o.value=q.id;$('correction-id').append(o);}renderCorrection();updateProblemLink();
}
function updateMethod(){const correcting=$('contribution-method').value==='correct';$('upload-fields').hidden=correcting;$('correction-fields').hidden=!correcting;$('preview-section').hidden=true;$('submission-section').hidden=true;updateProblemLink();}
function renderCorrection(){
 const q=current.find(q=>q.id===$('correction-id').value);if(!q)return;$('correction-stem').textContent=q.question;$('correction-json').value=JSON.stringify(q,null,2);$('correction-explanation').value=q.explanation??'';$('correction-reason').value='';$('correction-evidence').value='';
 $('correction-answers').replaceChildren(node('legend',m('answerKey')));const opts=Array.isArray(q.options)?q.options.map((o,i)=>typeof o==='string'?[String.fromCharCode(65+i),o]:[o.id,o.text]):Object.entries(q.options);
 for(const [id,text] of opts){const label=node('label',null,'answer-choice'),input=node('input');input.type='checkbox';input.value=id;input.checked=(q.correctAnswers??[q.correctAnswer]).includes(id);label.append(input,node('span',`${id}. ${text}`));$('correction-answers').append(label);}updateProblemLink();
}
async function createPreview(){
 $('contribution-error').textContent='';$('submission-section').hidden=true;
 try{
 const course=courseInfo();if(!course)throw Error(m('select'));let input;
 if($('contribution-method').value==='correct'){
  const q=JSON.parse($('correction-json').value),old=current.find(q=>q.id===$('correction-id').value);if(q.id!==old.id)throw Error('Corrections must keep the original ID.');
  const answers=[...$('correction-answers').querySelectorAll('input:checked')].map(n=>n.value);delete q.correctAnswer;delete q.correctAnswers;q.type=answers.length===1?'single_select':'multi_select';if(answers.length===1)q.correctAnswer=answers[0];else q.correctAnswers=answers;q.explanation=$('correction-explanation').value.trim();
  if(q.optionAnalysis) for(const [id,a] of Object.entries(q.optionAnalysis)){if(a.recommendedCorrect!==answers.includes(id))a.analysis='Correction proposal: '+$('correction-reason').value.trim();a.recommendedCorrect=answers.includes(id);}
  input={format:'peatale-contribution-v1',courseId:course.id,operations:[{action:'correct',baseHash:await fingerprint(old),question:q,reason:$('correction-reason').value.trim(),evidence:$('correction-evidence').value.trim()}]};
 }else{const file=$('contribution-file').files[0];if(!file)throw Error(m('chooseFile'));if(file.size>2*1024*1024)throw Error('Maximum submission size: 2 MB.');input=JSON.parse(await file.text());if(input?.question && !input.questions&&!input.operations)input=[input];}
 if($('contribution-course').value==='new'){const metadata=input?.newCourse??input?.courseMetadata;if(metadata){if(metadata.id&&metadata.id!==course.id)throw Error('Uploaded course metadata has a different course ID.');course.topics=metadata.topics??[];if(!course.chapters.length)course.chapters=metadata.chapters??[];validateCourse(course);}}
 preview=await previewContribution(course,current,input);if(courses.every(c=>c.id!==course.id))preview.newCourse=course;
 if($('contribution-method').value==='correct')for(const op of preview.operations)op.selected=true;
 renderPreview();
 }catch(e){$('contribution-error').textContent=e.message;}
}
function renderPreview(scroll=true){
 const adds=preview.operations.filter(o=>o.action==='add').length,corrections=preview.operations.length-adds;
 $('preview-summary').textContent=`${adds} ${m('add')} · ${corrections} ${m('correction')} · ${preview.unchanged.length} ${m('unchanged')}`;
 for(const [id,rows] of [['preview-errors',preview.errors],['preview-conflicts',preview.conflicts.map(c=>c.id+': '+c.reason)]]){$(id).replaceChildren(...rows.map(s=>node('p',s,'contribution-error')));}
 $('preview-warnings').replaceChildren(...preview.warnings.map(s=>node('li',s)));const c=preview.coverage;$('preview-coverage').textContent=`${c.chaptersRepresented}/${c.declaredChapters||'?'} ${m('enCoverage')}. ${c.declaredTopics?`${c.topicsRepresented}/${c.declaredTopics} declared topics represented. `:''}${c.note}${c.missingTopics.length?' Not yet represented: '+c.missingTopics.join(', '):''}`;
 $('preview-operations').replaceChildren();
 for(const op of preview.operations){const row=node('div',null,'proposal-row'),label=node('label',null,'single-toggle'),check=node('input');check.type='checkbox';check.checked=op.selected;check.addEventListener('change',()=>op.selected=check.checked);label.append(check,node('span',`${m(op.action==='add'?'add':'correction')} · ${op.question.id} · ${op.question.question}`));row.append(label);
 const detail=node('details');detail.append(node('summary',m('reviewNotes')));const old=current.find(q=>q.id===op.question.id);if(old)detail.append(questionCard(old,m('before')));detail.append(questionCard(op.question,m('after')));const raw=node('details');raw.append(node('summary',m('rawJson')),node('pre',JSON.stringify(op.question,null,2)));detail.append(raw);row.append(detail);
 if(op.action==='correct'){const why=node('label');why.append(node('span',m('reason')));const reason=node('textarea');reason.rows=2;reason.value=op.reason;reason.addEventListener('input',()=>op.reason=reason.value);why.append(reason);row.append(why);} $('preview-operations').append(row);
 }
 if(!preview.operations.length)$('preview-operations').append(node('p',m('noChanges')));
 $('prepare-button').disabled=Boolean(preview.errors.length||preview.conflicts.length||!preview.operations.length);$('preview-section').hidden=false;$('package-error').textContent='';if(scroll)$('preview-section').scrollIntoView({behavior:'smooth'});
}
function prepare(){try{if(!$('public-consent').checked)throw Error(m('consent'));prepared=packageContribution(preview,$('contribution-summary').value);if(preview.newCourse)prepared.newCourse=preview.newCourse;
 $('github-submit').href=issueLink(`[Catalogue submission] ${preview.course.title}`,null,'catalogue-submission.yml');$('submission-section').hidden=false;$('package-error').textContent='';$('submission-section').scrollIntoView({behavior:'smooth'});
 }catch(e){$('package-error').textContent=e.message;}}
$('contribution-course').addEventListener('change',()=>chooseCourse().catch(e=>$('contribution-error').textContent=e.message));$('contribution-method').addEventListener('change',updateMethod);$('correction-id').addEventListener('change',renderCorrection);$('preview-button').addEventListener('click',createPreview);$('prepare-button').addEventListener('click',prepare);
$('download-package').addEventListener('click',()=>download(prepared,`peatale-${prepared.courseId}-contribution.txt`));$('download-json').addEventListener('click',()=>download(prepared,`peatale-${prepared.courseId}-contribution.json`));
$('download-course').addEventListener('click',()=>{if(selectedCourse)download(cache.get(selectedCourse.id),`${selectedCourse.id}-current-bank.json`);});
$('new-title').addEventListener('input',()=>{if(!$('new-id').dataset.edited)$('new-id').value=$('new-title').value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,64);});$('new-id').addEventListener('input',()=>{$('new-id').dataset.edited='true';});
$('language-select').addEventListener('change',e=>{setLanguage(e.target.value);translate();});translate();
try{const r=await fetch('./data/catalogues.json',{cache:'no-cache'});if(!r.ok)throw Error('Course list unavailable.');courses=(await r.json()).courses??[];$('contribution-course').replaceChildren();for(const c of courses){const o=node('option',c.title);o.value=c.id;$('contribution-course').append(o);}const o=node('option',m('newCourse'));o.value='new';$('contribution-course').append(o);const params=new URLSearchParams(location.search);if(courses.some(c=>c.id===params.get('course')))$('contribution-course').value=params.get('course');await chooseCourse();if(params.get('question')&&current.some(q=>q.id===params.get('question'))){$('correction-id').value=params.get('question');$('contribution-method').value='correct';updateMethod();renderCorrection();}}catch(e){$('contribution-error').textContent=e.message;}

for (const id of ['contribution-file','new-title','new-id','new-chapters','correction-json','correction-explanation','correction-reason','correction-evidence','correction-answers']) $(id).addEventListener('input',()=>{ $('preview-section').hidden=true; $('submission-section').hidden=true; });

function questionCard(q,heading) {
 const box=node('div',null,'question-comparison');box.append(node('h3',heading),node('p',q.question));
 const opts=Array.isArray(q.options)?q.options.map((o,i)=>typeof o==='string'?[String.fromCharCode(65+i),o]:[o.id,o.text]):Object.entries(q.options);
 const key=q.correctAnswers??[q.correctAnswer],list=node('ul');for(const [id,text] of opts)list.append(node('li',(key.includes(id)?'✓ ':'')+id+'. '+text));box.append(list,node('p',q.explanation));return box;
}
