const escapeText=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icons=['M3 4h18v13H3zM9 21h6M12 17v4M3 8h18','M3 4h18v6H3zM3 14h18v6H3zM7 7h1M7 17h1','M6 2h12v20H6zM11 18h2','M12 2l8 3v6q0 7-8 11Q4 18 4 11V5zM8 11l3 3 5-5','M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0','M5 7h14l-4-4m4 14H5l4 4M3 10v4m18-4v4','M3 3h18v18H3zM7 12l3 3 7-7']
const glyph=i=>`<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="${icons[i]}"/></svg>`
let files=[],active=0,stage=0,runId=0,feedback='',opened=false
try{files=JSON.parse(localStorage.orbitV2||'[]');active=Number(localStorage.orbitJob)||0}catch{}
const completed=()=>files.filter(x=>x?.closed).length
const save=()=>{try{localStorage.orbitV2=JSON.stringify(files);localStorage.orbitJob=active}catch{}}
const phases=['التذكرة|Brief','التشخيص|Trace','الكود|Code','المراجعة|Review','النشر|Release','التقرير|Debrief']
const taskId=i=>'ORB-'+(241+i)
function selectJob(i){journeyAt=0;logAt=0;active=i;opened=false;stage=files[i]?.at||0;feedback='';save();render();scrollTo(0,0)}
function step(k){logAt=0;feedback='';stage=k;const f=files[active];f.at=k;f.max=Math.max(f.max,k);save();render();if(innerWidth<801)$('.steps').scrollIntoView();else scrollTo(0,0)}
function btn(label,fn,p=true){return `<button class="${p?'primary':'secondary'}" onclick="${fn}">${t(label)}</button>`}
function mentor(name,txt){return `<div class="mentor"><div class="avatar">${name.slice(0,2).toUpperCase()}</div><div><b dir="ltr">${name}</b><p>${t(txt)}</p></div></div>`}
function box(x){return '<section class="pane">'+x+'</section>'}
function chart(l,mode=0){
 const current=mode===2?l[20]:mode===1?l[19]*.95+(files[active].fault?l[19]+2:l[20])*.05:l[19]
 const line=Array.from({length:46},(_,k)=>[k*8, k<16?66+Math.sin(k)*2: k<31||!mode?23+Math.sin(k*5)*9+Math.cos(k*3)*6:mode===1?28+Math.sin(k)*8:66+Math.sin(k)*2].join(',')).join(' ')
 const c=mode===2?'#bdf875':'#ff927f'
 return `<div class="telemetry">${box(`<div class="row"><b>${t(l[18])}</b><span class="chartnumber" style="color:${c}" dir="ltr">${+current.toFixed(2)}%</span></div><svg class="spark" viewBox="0 0 360 82" preserveAspectRatio="none"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path stroke="#353442" d="M0 15h360M0 40h360M0 65h360"/><polygon points="0,82 ${line} 360,82" fill="url(#shade)"/><polyline points="${line}" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M124 0v82" stroke="#aea6cb" stroke-dasharray="3 4"/></svg><div class="row"><small>${t('آخر ١٥ دقيقة|Last 15 min')}</small><small dir="ltr">SLO ≤ ${l[21]}%</small></div>`)}
 ${box(`<div class="row"><b>${t('مسار الطلب|Request path')}</b><span class="mono blue">v${mode===2?'48.1':'48.0'}</span></div><div class="nodeflow">${l.slice(22).map((x,k)=>`<div>${glyph(k===0?0:k===1?active:4)}${x}</div>`).join('<i></i>')}</div>`)}
 </div>`
}
function studio(){
runId++
let l=jobs[active],f=files[active]??={code:l[8],max:0,at:0,custom:JSON.stringify(l[10][0][0])}
let cards=jobs.map((j,i)=>`<button class="ticket ${active===i?'active':''}" onclick="selectJob(${i})">${glyph(i)}<div><b dir="ltr" style="text-align:${en?'left':'right'}">${j[0]}</b><small>${files[i]?.closed?t('تم الحل|Resolved'):t(j[3])}</small></div><i class="status ${files[i]?.closed?'clear':''}"></i></button>`).join('')
let panel=''
if(stage===0)panel=box(mentor('Maya · Product',l[4])+`<div class="stage"><b>${t('دورك النهارده|Your shift')}</b><p>${t('ابدأ بالسجلات، حدّد السبب، واكتب الإصلاح. بعد الاختبارات راجع القرار وانشره تدريجيًا، وبعدها وثّق اللي حصل.|Inspect logs, identify the cause, code a fix and run tests. Review the decision, roll it out in stages and document the incident.')}</p></div>${btn('افتح سجل العطل|Inspect logs','step(1)')}`)+chart(l)+box('<div id="journey">'+story()+'</div>')+`<p class="note">${t('المؤشرات والأحداث محاكاة تعليمية. هتلاقي المرجع الحقيقي في التقرير.|Events and metrics are simulated. The debrief links the real reference.')}</p>`
if(stage===1)panel=chart(l)+box(`<div class="row"><h2>${t('سجل الأحداث|Event log')}</h2><span class="mono blue">trace / ${taskId(active)}</span></div><div id="replay">${replay()}</div>${mentor('Omar · Tech Lead',l[6])}<div class="stage">${t(l[7])}</div>${btn('افتح الملف وشغّل الاختبارات|Open code and tests','step(2)')}`)
if(stage===2)panel=editor(l,f)
if(stage===3)panel=box(`<div class="row"><h2>${t('مراجعة التعديل|Pull request')}</h2><span class="pass mono">CI ✓ ${l[10].length}/${l[10].length}</span></div><pre style="color:var(--coral)">${escapeText(l[8])}</pre><div class="pr">${escapeText(f.code)}</div><br>${mentor('Nora · Reviewer',l[11])}${(active%2?[12,13]:[13,12]).map(k=>`<button class="choice ${f.review===k?'on':''}" onclick="review(${k})">${t(l[k])}</button>`).join('')}${f.review?`<div class="stage">${f.review===12?'✓ '+t(l[14]):t('راجع المخاطر قبل الدمج. |Consider the risk before merging. ')+t(l[14])}</div>`:''}${f.review===12?btn('ادمج وابدأ النشر التدريجي|Merge and stage rollout','step(4)'):''}`)
if(stage===4)panel=releaseView(l,f)
if(stage===5)panel=debrief(l,f)
return `<div class="work"><aside class="${opened?'open':''}"><div class="workspaceTitle"><div class="orbit"><svg viewBox="0 0 40 40" width="35" height="35" stroke="white" fill="none" stroke-width="2"><circle cx="20" cy="20" r="11"/><ellipse cx="20" cy="20" rx="18" ry="6" transform="rotate(-34 20 20)"/></svg></div><div><b>Orbit Stay</b><small>${t('شركة تدريبية|Practice company')}</small></div><button class="fold secondary" onclick="opened=!opened;document.querySelector('aside').classList.toggle('open')">${t('الفِرق|Teams')} · 7</button></div><div class="tasks"><div class="row"><b>${t('تذاكر الفريق|Team tickets')}</b><small dir="ltr">${completed()} / 7</small></div><div class="meter" style="height:5px"><i style="width:${completed()/7*100}%"></i></div>${cards}</div></aside><article><div class="row"><span class="mono muted">${taskId(active)} &nbsp; / &nbsp; ${l[0]} &nbsp; / &nbsp; ${l[2]}</span><span class="alert ${f.closed?'fixed':''}">${f.closed?'RESOLVED':'● PROD SIM'}</span></div><h1>${t(l[3])}</h1><div class="steps">${phases.map((x,k)=>`<button class="${stage===k?'current':k<f.max?'past':''}" onclick="step(${k})" ${k>f.max?'disabled':''}>${k<f.max?'✓':k+1} ${t(x)}</button>`).join('')}</div>${panel}</article></div>`
}
function review(k){let f=files[active];f.review=k;if(k!==12){f.max=3;f.deploy=0;f.closed=false}save();render()}
function editor(l,f){return box(`<h3>${t('مطلوب منك|Acceptance criteria')}</h3><p>${t(l[7])}</p><div class="console"><div class="row"><b class="mono">${l[1]} · JavaScript</b><small>${t('تعديل مباشر|Editable')}</small></div><code>function fix(input) {</code><textarea aria-label="JavaScript" id="source" maxlength="12000" autocomplete="off" spellcheck="false" oninput="changeSource(this.value)">${escapeText(f.code)}</textarea><code>}</code></div><div class="btns">${btn('تشغيل الاختبارات|Run tests','execute(false)')}${btn('استرجع البداية|Reset code','putCode(8)',false)}${btn('تراجع|Undo','undoCode()',false)}</div><div id="tests" aria-live="polite">${results(l,f)}</div>
<details><summary>${t('جرّب مدخلاتك واعرض console.log|Try your own input and console.log')}</summary><p>${t('غيّر بيانات JSON وشغّل نفس الدالة على مثالك.|Edit the JSON and run the same function on your example.')}</p><textarea class="custom" id="custom" aria-label="JSON" maxlength="5000" oninput="files[active].custom=this.value;save()">${escapeText(f.custom)}</textarea>${btn('شغّل المثال|Run example','execute(true)',false)}<div id="example" aria-live="polite"></div></details>
<details><summary>${t('تلميح ومثال محلول|Hint and worked solution')}</summary><p>${t(l[6])}</p><pre>${escapeText(l[9])}</pre>${btn('جرّب الحل في المحرّر|Load solution','putCode(9)',false)}</details>
<small>${t('بيئة JavaScript محلية بمهلة ٣ ثواني. استخدم بيانات وهمية فقط.|Local JavaScript runner with a 3-second limit. Use sample data only.')}</small>`)}
function changeSource(text){
runId++;let f=files[active];if(f.old==null)f.old=f.code;f.code=text;f.max=2;f.review=0;f.deploy=0;f.closed=false;f.test=null;save()
$('#tests').innerHTML=results(jobs[active],f);$('#example').innerHTML=''
document.querySelectorAll('.steps button').forEach((b,k)=>{if(k>2){b.disabled=true;b.className='';b.textContent=(k+1)+' '+t(phases[k])}})
$('.alert').textContent='● PROD SIM';$('.alert').classList.remove('fixed')
}
function putCode(k){let f=files[active];f.old=f.code;$('#source').value=jobs[active][k];changeSource($('#source').value);$('#source').focus()}
function undoCode(){let f=files[active];if(f.old!=null){let old=f.old;f.old=f.code;$('#source').value=old;changeSource(old)}else $('#source').focus()}
function results(l,f){
if(!f.test)return `<small>${t('مثال اختبار|Sample test')}</small><pre>${escapeText(JSON.stringify(l[10][0][0]))}\nExpected: ${escapeText(JSON.stringify(l[10][0][1]))}</pre>`
let count=f.test.filter(x=>x.ok).length
return `<h3 class="${count===f.test.length?'pass':'fail'}">${count} / ${f.test.length} · ${t('اختبارات ناجحة|Tests passed')}</h3>${count===f.test.length?btn('افتح طلب مراجعة|Open pull request','step(3)'):'<p>'+t(l[6])+'</p>'}${f.test.map((r,k)=>`<div class="test"><code class="${r.ok?'pass':'fail'}">${r.ok?'✓ PASS':'× FAIL'} · ${escapeText(JSON.stringify(l[10][k][0]))}</code><code>expected: ${escapeText(JSON.stringify(l[10][k][1]))} · actual: ${escapeText(r.value)}</code>${r.logs?'<pre>'+escapeText(r.logs)+'</pre>':''}</div>`).join('')}`
}
async function execute(example){
let l=jobs[active],f=files[active],target=$(example?'#example':'#tests'),inputs,token=++runId
try{inputs=example?[JSON.parse(f.custom)]:l[10].map(a=>a[0])}catch{target.textContent=t('راجع صيغة JSON|Invalid JSON');return}
target.textContent=t('جارٍ التنفيذ…|Running…')
let r=await isolate(f.code,inputs)
if(token!==runId)return
if(r.err){target.innerHTML='<pre class="fail">'+escapeText(r.err)+'</pre>';return}
if(example){let v=r.out[0];target.innerHTML='<pre>'+escapeText([...v.logs,v.err||v.value].join('\n'))+'</pre>';return}
f.test=r.out.map((v,k)=>({ok:!v.err&&v.value===JSON.stringify(l[10][k][1]),value:v.err||v.value,logs:v.logs.join('\n').slice(0,1200)}))
if(!f.test.every(x=>x.ok)){f.max=2;f.review=0;f.closed=false;f.deploy=0}
save();render();$('#tests').scrollIntoView({block:'nearest'})}

