export const SCHEMA_VERSION = 1;
export const STATUS = {planned:'계획',running:'진행 중',review:'검토 중',done:'완료',blocked:'보류',archived:'보관'};
export const OBS_STATUS = {planned:'미측정',running:'측정 중',done:'측정 완료',blocked:'측정 불가'};
export const APPLICABILITY = {unknown:'미판정',candidate:'후보',conditional:'조건부 적용',ready:'적용 가능',rejected:'적용 어려움'};
export const COMPARISONS = {'overall':'Overall','self-free':'Self vs free space','self-other':'Self vs other'};
export const CUES = ['2D amodal','DINOv2','Geometry','RGB-D','Pose','VLM','Uncertainty'];
export const COLLECTIONS = ['goals','experiments','observations','references','principles','decisions'];
export const uid = () => crypto.randomUUID();
export const timestamp = () => new Date().toISOString();
export const day = (value=new Date()) => new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));
export const clone = value => JSON.parse(JSON.stringify(value));
export function emptyStore(){return {schemaVersion:SCHEMA_VERSION,revision:0,updatedAt:timestamp(),goals:[],experiments:[],observations:[],references:[],principles:[],decisions:[]};}
export function newExperiment(){return {id:uid(),code:'',title:'',goalId:'',question:'',status:'planned',priority:'normal',cues:[],protocol:'',dataset:'',split:'',learned:'',unknown:'',applicability:'unknown',applicabilityNote:'',result:'',failure:'',nextStep:'',source:'',updatedAt:timestamp()};}
export function newObservation(experimentId){return {id:uid(),experimentId,scene:'',object:'',frame:null,reach:null,reachDefinition:'',scope:'Unknown',comparison:'overall',status:'planned',method:'',protocol:'',dataset:'',split:'',metric:'',value:null,unit:'%',denominator:null,evidence:'',note:'',updatedAt:timestamp()};}
export function experimentTemplate(kind){const item=newExperiment();const specs={baseline:['EXP 39','Baseline 평가 프로토콜 확인',['RGB-D','Pose','Geometry'],'Full / Partial 평가 조건과 baseline의 재현 범위를 확인한다.'],amodal:['EXP 40','2D amodal 단서의 적용 가능성',['2D amodal','RGB-D'],'부분 관측에서 amodal 단서가 제공하는 정보와 적용 조건을 확인한다.'],feature:['EXP 41','DINOv2 특징의 추가 정보',['DINOv2','Geometry'],'특징 단서가 self / free space 및 self / other 구분에 제공하는 정보를 확인한다.']};const spec=specs[kind];if(!spec)throw new Error('Unknown template.');[item.code,item.title,item.cues,item.question]=spec;item.source='작성 템플릿 · 실제 실험 결과 미입력';return item;}
export function demoStore(){
 const data=emptyStore();
 data.goals=[{id:'demo-goal',title:'부분 관측에서 일관된 인스턴스와 미관측 형상 예측',description:'RGB-D와 pose를 이용하여 관측이 누적되는 동안 인스턴스와 의미·형상을 갱신한다.',successCriteria:'관측 범위, 객체 단위 정합성, 미관측 표면의 예측을 별도로 평가한다.',status:'active',updatedAt:timestamp()}];
 const a=experimentTemplate('baseline'),b=experimentTemplate('amodal'),c=experimentTemplate('feature');
 for(const [i,e]of[a,b,c].entries()){e.id=`demo-exp-${i}`;e.goalId='demo-goal';e.source='UI 동작 확인용 가상 예시. 실제 EXP 결과가 아닙니다.';e.protocol='demo-protocol-v1';e.dataset='Demo indoor';e.split='demo';}
 Object.assign(a,{status:'done',learned:'Full과 Partial을 별도 기록하면 관측 범위의 차이를 추적할 수 있다. (예시)',unknown:'다른 장면에서도 같은 경향인지 확인이 필요하다. (예시)',applicability:'conditional',applicabilityNote:'동일한 readout 조건을 사용할 때 비교한다. (예시)',nextStep:'Partial 조건에서 반복 측정 결과를 추가한다. (예시)'});
 Object.assign(b,{status:'blocked',learned:'가려짐이 큰 객체에서는 단서의 일관성 검토가 필요하다. (예시)',unknown:'시점 변화와 객체 경계의 영향은 분리되지 않았다. (예시)',failure:'서로 다른 시점의 예측 경계가 일치하지 않음. (가상 실패 원인)',nextStep:'같은 객체의 두 시점에서 경계를 대조한다. (예시)',applicability:'candidate'});
 Object.assign(c,{status:'running',learned:'Self vs free space와 self vs other를 분리하여 기록할 수 있다. (예시)',unknown:'Geometry 대비 특징의 추가 기여는 아직 미판정이다. (예시)',nextStep:'Reach 25%에서 self vs other 대조를 기록한다. (예시)',applicability:'unknown'});
 data.experiments=[a,b,c];
 for(const [i,e]of data.experiments.entries())for(const reach of [10,25,50]){const o=newObservation(e.id);Object.assign(o,{id:`demo-obs-${i}-${reach}`,scene:'demo_scene',object:`object_${i+1}`,frame:reach*10,reach,reachDefinition:'예시: 전체 궤적의 frame 비율',scope:'Partial',comparison:i===2?'self-other':i===1?'self-free':'overall',status:i===0?'done':i===1?'blocked':reach===10?'done':reach===25?'running':'planned',dataset:'Demo indoor',split:'demo',protocol:'demo-protocol-v1',method:i===2?'Feature prior':'Baseline',note:'UI용 가상 상태. 측정 수치는 포함하지 않음.'});data.observations.push(o);}
 data.references=[{id:'demo-reference',type:'idea',title:'관측이 추가될 때 의미 예측의 변화를 기록하기',url:'',authors:'',year:'',status:'검토 중',tags:['Uncertainty','Online update'],experimentIds:[c.id],summary:'연속적 갱신에서 예측의 변화량을 추적하는 아이디어. (예시)',applicability:'추가 관측에 대한 갱신 판단에 연결 가능한지 검토. (예시)',updatedAt:timestamp()}];
 data.principles=[{id:'demo-principle-1',title:'연구 목표와 구현 가정을 구분한다',body:'End-to-end pipeline과 Q-Completion은 확정된 전제로 두지 않는다. 검증할 질문과 관측 근거를 먼저 기록한다.',status:'active',updatedAt:timestamp()},{id:'demo-principle-2',title:'미측정과 성능 0을 구분한다',body:'값이 없거나 분모가 0인 항목은 미판정으로 기록한다. Full / Partial과 비교 대상이 다른 수치는 합산하지 않는다.',status:'active',updatedAt:timestamp()}];
 data.decisions=[{id:'demo-decision',date:day(),title:'평가 비교 축을 분리하여 관리',context:'조건이 다른 평가를 한 값으로 요약하면 해석이 어려움. (예시)',decision:'Full / Partial, self vs free space / self vs other를 별도 행으로 기록. (예시)',reason:'비교 조건과 미측정 항목을 보존하기 위함. (예시)',revisit:'같은 protocol의 반복 결과가 확보되었을 때',experimentIds:[a.id,c.id],status:'accepted',updatedAt:timestamp()}];return data;
}
const isText = x => typeof x==='string' && x.length<=100000;
const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
const textFields={goals:['title','description','successCriteria','status'],experiments:['code','title','goalId','question','status','priority','protocol','dataset','split','learned','unknown','applicability','applicabilityNote','result','failure','nextStep','source'],observations:['experimentId','scene','object','reachDefinition','scope','comparison','status','method','protocol','dataset','split','metric','unit','evidence','note'],references:['type','title','url','authors','year','status','summary','applicability'],principles:['title','body','status'],decisions:['date','title','context','decision','reason','revisit','status']};
export function validateStore(input){
 assert(input && typeof input==='object'&&!Array.isArray(input),'JSON 객체가 필요합니다.');
 assert(input.schemaVersion===SCHEMA_VERSION,'지원하지 않는 백업 버전입니다.');
 assert(Number.isSafeInteger(input.revision)&&input.revision>=0,'잘못된 revision입니다.');
 assert(isText(input.updatedAt)&&Number.isFinite(Date.parse(input.updatedAt)),'잘못된 저장 시각입니다.');
 const output={schemaVersion:SCHEMA_VERSION,revision:input.revision,updatedAt:input.updatedAt};const ids=new Set();
 for(const key of COLLECTIONS){assert(Array.isArray(input[key])&&input[key].length<=20000,`${key}: 올바른 목록이 필요합니다.`);output[key]=input[key].map(row=>{
  assert(row&&typeof row==='object'&&!Array.isArray(row),`${key}: 잘못된 항목입니다.`);
  assert(typeof row.id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(row.id)&&!ids.has(row.id),'ID가 잘못되었거나 중복되었습니다.');ids.add(row.id);
  const item={id:row.id};for(const field of textFields[key]){assert(isText(row[field]),`${key}.${field}: 문자열이 필요합니다.`);item[field]=row[field];}
  assert(isText(row.updatedAt)&&Number.isFinite(Date.parse(row.updatedAt)),'항목의 수정 시각이 올바르지 않습니다.');item.updatedAt=row.updatedAt;
  for(const field of(key==='experiments'?['cues']:key==='references'?['tags','experimentIds']:key==='decisions'?['experimentIds']:[])){assert(Array.isArray(row[field])&&row[field].length<=200&&row[field].every(isText),`${field}: 문자열 목록이 필요합니다.`);item[field]=[...row[field]];}
  if(key==='references'){assert(['paper','idea'].includes(item.type),'자료 유형이 올바르지 않습니다.');assert(!item.url||safeURL(item.url),'http 또는 https URL이 필요합니다.');}
  if(key==='experiments'){assert(Object.hasOwn(STATUS,item.status),'실험 상태가 올바르지 않습니다.');assert(Object.hasOwn(APPLICABILITY,item.applicability),'적용 가능성 값이 올바르지 않습니다.');assert(item.code.trim()&&item.title.trim(),'EXP 번호와 제목을 입력하세요.');}
  if(key==='observations'){
   for(const field of ['frame','reach','value','denominator']){assert(row[field]===null||(typeof row[field]==='number'&&Number.isFinite(row[field])),`${field}: 숫자 또는 null이 필요합니다.`);item[field]=row[field];}
   assert(item.frame===null||(Number.isSafeInteger(item.frame)&&item.frame>=0),'frame t는 0 이상의 정수입니다.');
   assert(item.reach===null||[10,25,50].includes(item.reach),'reach는 10, 25, 50 또는 미지정입니다.');
   assert(item.denominator===null||(Number.isSafeInteger(item.denominator)&&item.denominator>=0),'분모는 0 이상의 정수입니다.');
   assert(item.denominator!==0||item.value===null,'분모가 0이면 측정값을 비워 두세요.');
   assert(['Full','Partial','Unknown'].includes(item.scope),'평가 범위가 올바르지 않습니다.');
   assert(Object.hasOwn(COMPARISONS,item.comparison)&&Object.hasOwn(OBS_STATUS,item.status),'비교 대상 또는 측정 상태가 올바르지 않습니다.');
   assert(item.value===null||(item.metric.trim()&&item.status==='done'),'수치는 측정 완료 상태에서 metric 이름과 함께 입력하세요.');
   assert(item.reach===null||item.reachDefinition.trim(),'reach의 분모와 기준을 입력하세요.');
  }
  if(['goals','references','principles','decisions'].includes(key))assert(item.title.trim(),'제목을 입력하세요.');
  return item;
 });}
 const expIds=new Set(output.experiments.map(e=>e.id)),goalIds=new Set(output.goals.map(g=>g.id)),codes=new Set();
 for(const e of output.experiments){assert(!codes.has(e.code.trim().toLowerCase()),'EXP 번호가 중복됩니다.');codes.add(e.code.trim().toLowerCase());assert(!e.goalId||goalIds.has(e.goalId),'연결된 연구 목표가 없습니다.');}
 for(const o of output.observations)assert(expIds.has(o.experimentId),'평가 기록에 연결된 실험이 없습니다.');
 for(const e of [...output.references,...output.decisions])assert(e.experimentIds.every(id=>expIds.has(id)),'연결된 실험이 없습니다.');
 return output;
}
export const safeURL=value=>{try{const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:'';}catch{return '';}};
export function searchRecords(data,query){const terms=query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);const found={};for(const key of COLLECTIONS)found[key]=data[key].filter(row=>terms.every(term=>JSON.stringify(row).toLocaleLowerCase().includes(term)));return found;}
export function filteredExperiments(data,filters={}){const found=searchRecords(data,filters.query||'');const related=new Set(found.observations.map(o=>o.experimentId));return data.experiments.filter(e=>(!filters.query||found.experiments.some(x=>x.id===e.id)||related.has(e.id))&&(!filters.status||e.status===filters.status)&&(!filters.cue||e.cues.includes(filters.cue))&&(!filters.applicability||e.applicability===filters.applicability));}
export function dashboardStats(data){return {total:data.experiments.length,active:data.experiments.filter(e=>['running','review'].includes(e.status)).length,done:data.experiments.filter(e=>e.status==='done').length,observations:data.observations.length,measured:data.observations.filter(o=>o.status==='done').length,unknown:data.experiments.filter(e=>e.unknown.trim()||e.applicability==='unknown').length,blocked:data.experiments.filter(e=>e.status==='blocked').length};}
export function reachStatus(data,experimentId,reach){const rows=data.observations.filter(o=>o.experimentId===experimentId&&o.reach===reach);if(!rows.length)return 'empty';if(rows.every(o=>o.status==='done'))return 'done';if(rows.some(o=>o.status==='blocked'))return 'blocked';if(rows.some(o=>['running','done'].includes(o.status)))return 'running';return 'planned';}
export function conditionKey(o){return JSON.stringify(['dataset','split','protocol','scene','object','frame','reach','reachDefinition','scope','comparison','metric','unit'].map(k=>o[k]));}
export function comparisonGroups(data,ids){const groups=new Map();for(const o of data.observations.filter(x=>ids.includes(x.experimentId))){const key=conditionKey(o);if(!groups.has(key))groups.set(key,{key,condition:o,rows:[]});groups.get(key).rows.push(o);}return [...groups.values()];}
export function csvCell(value){let s=value==null?'':Array.isArray(value)?JSON.stringify(value):String(value);if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
export function exportCSV(data){const keys=['record_type',...new Set(COLLECTIONS.flatMap(k=>data[k].flatMap(r=>Object.keys(r))))];const lines=[keys.map(csvCell).join(',')];for(const key of COLLECTIONS)for(const row of data[key])lines.push(keys.map(field=>csvCell(field==='record_type'?key:row[field])).join(','));return '\uFEFF'+lines.join('\r\n')+'\r\n';}
const md=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/[\\`*_{}\[\]()#+.!|~-]/g,'\\$&').replaceAll('\n','  \n');
export function exportMarkdown(data,{meeting=false,ids=null}={}){
 const exps=ids?data.experiments.filter(e=>ids.includes(e.id)):data.experiments;const out=[`# ov3dlab · ${meeting?'Meeting summary':'Research archive'}`,`\nExported: ${day()} (Asia/Seoul)\n`,`## Research goals\n`];
 for(const g of data.goals)out.push(`### ${md(g.title)}\n${md(g.description)}\n\nSuccess criteria: ${md(g.successCriteria)}\n`);
 for(const e of exps){out.push(`## ${md(e.code)} · ${md(e.title)}\n`,`Status: ${md(STATUS[e.status])} | Cues: ${md(e.cues.join(', '))}\n`,`Question: ${md(e.question)}\n`,`Protocol: ${md(e.protocol)} | Dataset: ${md(e.dataset)} | Split: ${md(e.split)}\n`,`### Learned\n${md(e.learned)||'Unrecorded'}\n`,`### Unknown\n${md(e.unknown)||'Unrecorded'}\n`,`### Next-step applicability\n${md(APPLICABILITY[e.applicability])}: ${md(e.applicabilityNote)}\n`,`### Result and failure\n${md(e.result)||'Unrecorded'}\n\n${md(e.failure)||'No failure recorded'}\n`,`### Next step\n${md(e.nextStep)||'Unrecorded'}\n`,`Source: ${md(e.source)}\n`);
  const obs=data.observations.filter(o=>o.experimentId===e.id);if(obs.length){out.push('| Scene / Object | Frame t | Reach | Scope | Comparison | Method / Metric | Value | Status |','| --- | --- | --- | --- | --- | --- | --- | --- |');for(const o of obs)out.push(`| ${md(o.scene)} / ${md(o.object)} | ${o.frame??'—'} | ${o.reach===null?'—':o.reach+'%'} | ${o.scope} | ${md(COMPARISONS[o.comparison])} | ${md(o.method)} / ${md(o.metric)} | ${o.value===null?'Unmeasured':o.value+' '+md(o.unit)} | ${md(OBS_STATUS[o.status])} |`);out.push('');for(const o of obs)out.push(`- ${md(o.scene)} / ${md(o.object)}: protocol=${md(o.protocol)}, dataset=${md(o.dataset)}, split=${md(o.split)}, reach definition=${md(o.reachDefinition)}, denominator=${o.denominator??'unknown'}; evidence=${md(o.evidence)}; note=${md(o.note)}`);out.push('');}
 }
 out.push('## References and ideas\n');for(const r of data.references.filter(r=>!ids||r.experimentIds.some(x=>ids.includes(x))))out.push(`### ${md(r.title)}\nType: ${md(r.type)} | ${md(r.authors)} | ${md(r.year)} | ${md(r.status)}\n\n${md(r.summary)}\n\nApplicability: ${md(r.applicability)}\n\nURL: ${md(r.url)}\n\nLinked experiments: ${md(r.experimentIds.map(id=>data.experiments.find(e=>e.id===id)?.code||id).join(', '))}\n`);
 out.push('## Research principles\n');for(const p of data.principles)out.push(`### ${md(p.title)}\n${md(p.body)}\n`);
 out.push('## Decision log\n');for(const d of data.decisions.filter(d=>!ids||!d.experimentIds.length||d.experimentIds.some(x=>ids.includes(x))))out.push(`### ${md(d.date)} · ${md(d.title)}\nContext: ${md(d.context)}\n\nDecision: ${md(d.decision)}\n\nReason: ${md(d.reason)}\n\nRevisit: ${md(d.revisit)}\n`);return out.join('\n');
}
export function removeRecord(data,collection,id){const next=clone(data);if(collection==='observations'){const removed=next.observations.find(o=>o.id===id);const parent=next.experiments.find(e=>e.id===removed?.experimentId);if(parent)parent.updatedAt=timestamp();}next[collection]=next[collection].filter(x=>x.id!==id);if(collection==='experiments'){next.observations=next.observations.filter(o=>o.experimentId!==id);for(const row of [...next.references,...next.decisions])row.experimentIds=row.experimentIds.filter(x=>x!==id);}if(collection==='goals')for(const e of next.experiments)if(e.goalId===id)e.goalId='';return next;}
