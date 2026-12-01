import { readFile, writeFile, mkdir, unlink, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { dirname } from 'node:path';
import { planContribution } from './contribution-store.mjs';
const token=process.env.GH_TOKEN, repo=process.env.GITHUB_REPOSITORY;
if(!token||!repo)throw Error('GitHub workflow credentials missing.');
const api=async(method,path,body)=>{
 const r=await fetch(`https://api.github.com/repos/${repo}/${path}`,{method,headers:{Authorization:`Bearer ${token}`,Accept:'application/vnd.github+json','Content-Type':'application/json','X-GitHub-Api-Version':'2022-11-28'},...(body?{body:JSON.stringify(body)}:{})});
 if(!r.ok)throw Error(`GitHub ${method} ${path}: ${r.status} ${(await r.text()).slice(0,500)}`);return r.status===204?null:r.json();
};
const event=JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH,'utf8'));
const number=event.issue?.number??Number(event.inputs?.issue_number);
if(!Number.isInteger(number)||number<1)throw Error('Invalid issue number.');
const issue=await api('GET',`issues/${number}`);
if(issue.state!=='open'||!issue.labels.some(l=>l.name==='catalogue-submission'))throw Error('Open catalogue-submission issue required.');
const branch=`contribution/issue-${number}`, marker='<!-- peatale-submission -->';
let pull=null;
try{
 if(!/\[[xX]\]\s+I may publish/i.test(issue.body??''))throw Error('Confirm the publication-permission checkbox in the submission form.');
 const match=issue.body?.match(/https:\/\/github\.com\/user-attachments\/files\/\d+\/[a-zA-Z0-9_.%-]+\.txt(?:\?[^\s)]*)?/i);
 const inline=issue.body?.match(/```json\s*([\s\S]*?)```/i);
 if(!match&&!inline)throw Error('Attach the prepared .txt file from PEATALE to the Contribution file field, then save the issue.');
 // Public attachment fetch never receives repository credentials; redirects are allowlisted.
 let url=match?.[0], attachment=inline?.[1];
 for(let i=0;!attachment&&i<5;i++) {
  const u=new URL(url);if(u.protocol!=='https:'||!['github.com','objects.githubusercontent.com','github-production-user-asset-6210df.s3.amazonaws.com','user-images.githubusercontent.com','release-assets.githubusercontent.com'].includes(u.hostname))throw Error('Unsupported attachment redirect.');
  const r=await fetch(u,{redirect:'manual'});
  if([301,302,303,307,308].includes(r.status)){url=new URL(r.headers.get('location'),url).href;continue;}
  if(!r.ok)throw Error('Could not download the public attachment.');
  const chunks=[];let total=0;for await(const chunk of r.body){total+=chunk.byteLength;if(total>2*1024*1024)throw Error('Maximum attachment size: 2 MB.');chunks.push(chunk);}attachment=Buffer.concat(chunks).toString('utf8');break;
 }
 if(!attachment)throw Error('Attachment download did not complete.');
 const payload=JSON.parse(attachment);
 const main=(await api('GET','git/ref/heads/main')).object.sha;
 const original=new Map();
 const readJson=async file=>{
  let data=await api('GET',`contents/${file}?ref=${main}`);if(data.type!=='file')throw Error('Expected a regular JSON catalogue file.');if(data.encoding!=='base64')data=await api('GET',`git/blobs/${data.sha}`);if(data.encoding!=='base64')throw Error('Expected base64 JSON content.');
  const text=Buffer.from(data.content,'base64').toString('utf8');original.set(file,text);return JSON.parse(text);
 };
 const plan=await planContribution(readJson,payload,{author:issue.user.login,issue:number,at:new Date().toISOString()});
 // Only data files can be written. Run the trusted main-branch tests and build before giving a success status.
 for(const [path,content] of plan.files) {
  if(path!=='courses.json'&&!/^question-banks\/[a-z0-9-]+\/[a-zA-Z0-9_.-]+\.json$/.test(path))throw Error('Non-catalogue path rejected.');
  if(content===null){await unlink(path);continue;}
  await mkdir(dirname(path),{recursive:true});await writeFile(path,content);
 }
 const tests=(await readdir('apps/quiz/tests')).filter(f=>f.endsWith('.test.mjs')).map(f=>'apps/quiz/tests/'+f);
 for(const args of [['--test',...tests],['apps/quiz/scripts/build.mjs']]) {
  const result=spawnSync(process.execPath,args,{encoding:'utf8',timeout:120000});
  if(result.status!==0){console.error(result.stdout,result.stderr,result.error?.message??'');throw Error('Trusted tests/build failed. A maintainer can inspect the complete workflow logs.');}
 }
 const tree=[];
 for(const [path,content] of plan.files) {
  if(content===original.get(path))continue;
  if(content===null){tree.push({path,mode:'100644',type:'blob',sha:null});continue;}
  const blob=await api('POST','git/blobs',{content,encoding:'utf-8'});tree.push({path,mode:'100644',type:'blob',sha:blob.sha});
 }
 const base=await api('GET',`git/commits/${main}`), nextTree=await api('POST','git/trees',{base_tree:base.tree.sha,tree});
 const commit=await api('POST','git/commits',{message:`Catalogue contribution #${number}: ${plan.course.title}`,tree:nextTree.sha,parents:[main]});
 const existing=await api('GET',`pulls?state=open&head=${repo.split('/')[0]}:${branch}`);
 if(existing.length){pull=existing[0];await api('PATCH',`git/refs/heads/${branch}`,{sha:commit.sha,force:true});}
 else {try{await api('POST','git/refs',{ref:`refs/heads/${branch}`,sha:commit.sha});}catch(e){if(!String(e).includes('422'))throw e;await api('PATCH',`git/refs/heads/${branch}`,{sha:commit.sha,force:true});}}
 const corrections=payload.operations.filter(o=>o.action==='correct').slice(0,20).map(o=>`- ${o.question.id}: ${String(o.reason).slice(0,400)}${o.evidence?' Evidence: '+String(o.evidence).slice(0,300):''}`).join('\n');
 const c=plan.preview.coverage;
 const body=`${marker}\n## Catalogue proposal\n\nCourse: ${plan.course.title}\n\n${plan.added} additions · ${plan.corrected} corrections.\n\nSubmitted by @${issue.user.login}. Closes #${number}.\n\n### Submission summary\n${payload.summary}\n\n### Corrections\n${corrections||'No corrections.'}\n\n### Coverage\n${c.chaptersRepresented}/${c.declaredChapters||'?'} chapters represented; ${c.topicsRepresented}/${c.declaredTopics||'?'} declared topics represented. ${c.note}\n\nSource content, answer correctness and sufficient depth require human review. Omitted questions were retained. Full reasons and question data are available in the diff.\n\n### Review notes\n${plan.preview.warnings.slice(0,40).map(w=>'- '+w.slice(0,300)).join('\n')}\n\nApproval by the repository owner is required before publication.`;
 const title=`[Catalogue] ${plan.course.title}: ${plan.added} additions, ${plan.corrected} corrections`;
 if(pull)await api('PATCH',`pulls/${pull.number}`,{title,body});else pull=await api('POST','pulls',{title,head:branch,base:'main',body});
 await api('POST',`statuses/${commit.sha}`,{state:'success',context:'catalogue-proposal',description:'Delta, tests and build passed; evidence/key await owner review.',target_url:`https://github.com/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}`});
 await api('POST',`issues/${number}/comments`,{body:`${marker}\n🌱 The Benevolent Pea has received your proposal.\n\n[View pull request](${pull.html_url})\n\n${plan.added} additions · ${plan.corrected} corrections. Structural checks passed; answer correctness and source evidence still require approval. Nothing has been published yet.`});
 console.log(`Created/updated PR #${pull.number} for issue #${number}.`);
}catch(e){
 await api('POST',`issues/${number}/comments`,{body:`${marker}\nThe submission could not be prepared: ${String(e.message).slice(0,1800)}\n\nFix the file on the PEATALE contribution page, attach the corrected .txt file and edit the issue to retry. No changes were published.`});
 throw e;
}
