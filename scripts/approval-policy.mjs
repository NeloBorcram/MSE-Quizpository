export function approvalDecision({pull,reviews,statuses,files,repo}) {
  if(pull.state!=='open'||pull.draft||pull.user?.login!=='github-actions[bot]'||pull.head?.repo?.full_name!==repo||!/^contribution\/issue-\d+$/.test(pull.head.ref)||pull.base.ref!=='main') return {allowed:false,reason:'Not an open bot catalogue proposal.'};
  const owner=repo.split('/')[0].toLowerCase();
  const review=reviews.filter(r=>r.user.login.toLowerCase()===owner&&['APPROVED','CHANGES_REQUESTED','DISMISSED'].includes(r.state)).at(-1);
  if(review?.state!=='APPROVED'||review.commit_id!==pull.head.sha) return {allowed:false,reason:'The current revision has no owner approval.'};
  if(!statuses.some(s=>s.context==='catalogue-proposal'&&s.state==='success'&&s.creator.login==='github-actions[bot]')) return {allowed:false,reason:'The trusted catalogue validation has not passed.'};
  if(pull.changed_files>100||files.some(f=>f.filename!=='courses.json'&&!/^question-banks\/[a-z0-9-]+\/[a-zA-Z0-9_.-]+\.json$/.test(f.filename))) return {allowed:false,reason:'Only catalogue data and registry changes can merge automatically.'};
  return {allowed:true,reason:'Current revision approved by owner; trusted validation passed.'};
}
