import { readFile } from 'node:fs/promises';
import { approvalDecision } from './approval-policy.mjs';
const token=process.env.GH_TOKEN, repo=process.env.GITHUB_REPOSITORY;
const api=async(method,path,body)=>{
 const r=await fetch(`https://api.github.com/repos/${repo}/${path}`,{method,headers:{Authorization:`Bearer ${token}`,Accept:'application/vnd.github+json','Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 if(!r.ok)throw Error(`GitHub ${method} ${path}: ${r.status}`);return r.status===204?null:r.json();
};
const event=JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH,'utf8'));
const n=event.pull_request?.number??Number(event.inputs?.pull_number);
if(!Number.isInteger(n)||n<1)throw Error('Missing PR number.');
const pull=await api('GET',`pulls/${n}`);
const reviews=await api('GET',`pulls/${n}/reviews?per_page=100`);
const status=await api('GET',`commits/${pull.head.sha}/status`);
const files=await api('GET',`pulls/${n}/files?per_page=100`);
const decision=approvalDecision({pull,reviews,statuses:status.statuses,files,repo});
if(!decision.allowed){console.log(decision.reason+' No automatic merge.');process.exit(0);}
const result=await api('PUT',`pulls/${n}/merge`,{sha:pull.head.sha,merge_method:'squash'});
if(!result.merged)throw Error('Merge was not completed; resolve conflicts or missing requirements.');
// GITHUB_TOKEN pushes do not trigger another workflow. Explicit dispatch is supported.
await api('POST','actions/workflows/pages.yml/dispatches',{ref:'main'});
console.log(`Owner-approved PR #${n} merged; publication dispatched.`);
