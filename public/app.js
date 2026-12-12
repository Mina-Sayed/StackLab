const $=s=>document.querySelector(s)
let en=false,done=[],filter=-1,idx=-1,n,s=0,answer=-1,prev=null,solved=false
try{en=localStorage.stackLang==='en';done=JSON.parse(localStorage.stackDone||'[]')}catch{}
const t=x=>x.split('|')[+en]||x.split('|')[0], level=i=>t(['مبتدئ|Beginner','متوسط|Intermediate','متقدم|Advanced'][labs[i][2]]),next=()=>labs.findIndex((_,i)=>!done.includes(i)),navs=['الشركة|Studio','المختبرات|Labs','قصص الشركات|Case studies','تقدّمي|Progress'],routes=['studio','labs','cases','progress']
function go(x){location.hash=typeof x==='number'?'lab-'+x:routes[x]||x}
function switchLocale(){en=!en;try{localStorage.stackLang=en?'en':'ar'}catch{}render()}
function head(tab){
document.documentElement.dir=en?'ltr':'rtl';document.documentElement.lang=en?'en':'ar'
$('header').innerHTML=`<div class="bar"><button onclick="go('studio')" class="logo"><svg width="34" height="36" viewBox="0 0 34 36" fill="#bef96a"><path d="M1 10l16-8 16 8-16 8zM1 18l5-2.5 11 5.5 11-5.5 5 2.5-16 8zM1 26l5-2.5 11 5.5 11-5.5 5 2.5-16 8z"/></svg><b>Stack<span>Lab</span></b></button><nav>${navs.map((x,i)=>`<button class="${i===tab?'on':''}" onclick="go('${routes[i]}')">${t(x)}</button>`).join('')}</nav><div class="tools"><button class="chip" onclick="switchLocale()"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="8"/><ellipse cx="10" cy="10" rx="3.6" ry="8"/><path d="M2 10h16"/></svg>${en?'عربي':'English'}</button><button class="tag" onclick="go('progress')"><svg width="15" height="21" viewBox="0 0 16 22"><path fill="#bef96a" d="M9 0L0 13h6l-1 9L16 8H9z"/></svg>${done.length*100} XP</button></div></div>`
}
const play='<svg width="16" height="16" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1L15 8 3 15z"/></svg>'
function card(l,i,cases=false){return `<${cases?'article':'button'} class="card" style="--c:${palettes[i][0]}" ${cases?'':'onclick="go('+i+')"'}>${cover(i)}<div class="pad"><h3>${cases?l[0]+' · ':''}${t(l[3])}</h3><p>${t(l[cases?19:4])}</p><div class="row">${cases?`<a href="${l[1]}" target="_blank" rel="noopener">${t('المصدر الأصلي|Original source')}</a><button onclick="go(${i})">${t('جرّب المعمل|Try lab')}</button>`:`<span class="company" dir="ltr">${l[0]}</span><span>${done.includes(i)?'<b class="ok">✓ '+t('مكتمل|Completed')+'</b>':t('تجربة + سؤال|Lab + quiz')+' &nbsp;·&nbsp; <bdi>100 XP</bdi>'}</span>`}</div></div></${cases?'article':'button'}>`}
function home(){return `<div class="hero">${heroArt()}<section><div class="eyebrow">SYSTEM DESIGN</div><h1>${t('صمّم أنظمة <em>تتحمّل الضغط</em>|Build systems <em>that scale</em>')}</h1><p>${t('جرّب حلولك على أنظمة بتحاكي الواقع، وشوف تأثير كل قرار قبل ما تطبّقه في شغلك.|Break a system, try a fix and see the impact of each decision before shipping it.')}</p><div class="actions"><button class="primary" onclick="go(${Math.max(0,next())})">${play}${t(!done.length?'ابدأ أول معمل|Start first lab':next()<0?'راجع المعامل|Review labs':'كمّل المسار|Continue path')}</button><span class="meta">${t('٦ معامل تفاعلية  ·  ٦ شركات|6 interactive labs  ·  6 companies')}</span></div></section></div>
<div class="row"><h2>${t('المختبرات|Interactive labs')}</h2><div class="filters">${['الكل|All','مبتدئ|Beginner','متوسط|Intermediate','متقدم|Advanced'].map((x,k)=>`<button class="${filter===k-1?'on':''}" onclick="filter=${k-1};render()">${t(x)}</button>`).join('')}</div></div><div class="grid">${labs.map((l,i)=>filter<0||filter===l[2]?card(l,i):'').join('')}</div>`}
function progress(){return `<div class="panel row"><h2>Orbit Stay · ${completed()} / 7</h2>${btn("تابع التذاكر|Resume tickets","go('studio')")}</div><h1>${t(navs[3])}</h1><div class="panel"><div class="row"><h2 dir="ltr">${done.length} / 6</h2><em dir="ltr">${done.length*100} XP</em></div><div class="meter"><i style="width:${done.length*100/6}%"></i></div><p>${t('تقدّمك محفوظ على المتصفح ده. حلّ التجربة والسؤال عشان تكسب ١٠٠ نقطة لكل معمل.|Progress lives in this browser. Complete the experiment and quiz to earn 100 XP per lab.')}</p><div class="actions"><button class="primary" onclick="go(${Math.max(0,next())})">${t(next()<0?'مراجعة|Review':'تابع التعلّم|Keep learning')}</button><button class="secondary" onclick="badge()">${t('اعرض بطاقة النتيجة|View scorecard')} PNG</button></div><div id="badgeView"></div></div><div class="grid">${labs.map((l,i)=>card(l,i)).join('')}</div>`}
function badge(){
let canvas=document.createElement('canvas');canvas.width=1080;canvas.height=720;let c=canvas.getContext('2d')
c.fillStyle='#171327';c.fillRect(0,0,1080,720)
for(let i=0;i<54;i++){c.fillStyle='#342950';c.fillRect(i*20,0,1,720);c.fillRect(0,i*20,1080,1)}
c.textAlign='center'
function line(y,size,str,col='#fff'){c.font='bold '+size+'px Arial';c.fillStyle=col;c.fillText(str,540,y,980)}
line(100,53,'StackLab   /   SYSTEM DESIGN','#ba9fff');line(274,130,done.length*100+' XP','#bef96a');line(368,48,t('أنهيت '+done.length+' من 6 معامل|I completed '+done.length+' of 6 labs'))
labs.forEach((l,i)=>{c.fillStyle=done.includes(i)?'#bef96a':'#50436e';c.fillRect(100+148*i,425,132,16);line(491,27,l[0])})
line(615,44,t('تقدر تحلّ التحديات الستة؟|Can you solve all six?'),'#c9b3ff')
let view=$('#badgeView')
view.innerHTML='<img style="display:block;width:min(100%,540px);margin:18px 0;border-radius:14px" alt="StackLab XP"><a download="StackLab.png">'+t('حفظ الصورة|Save image')+' PNG</a>'
view.querySelector('img').src=canvas.toDataURL()
canvas.toBlob(blob=>view.querySelector('a').href=URL.createObjectURL(blob))
view.scrollIntoView({block:'nearest'})}
function lab(l){return `<div class="row"><button class="secondary" onclick="go('labs')">${t('كل المختبرات|All labs')}</button><span class="eyebrow">${l[0]} · ${level(idx)}</span></div><h1>${t(l[3])}</h1><p>${t(l[5])}</p><div class="pair"><div class="panel"><h3>${t('توقّع النتيجة وجرّب|Predict and test')}</h3><p>${t(l[15])}</p><div class="row"><label for="load">${t(l[6])}</label><em id="num">${n}</em></div><input dir="ltr" id="load" type="range" min="${l[7]}" max="${l[8]}" step="${l[9]}" value="${n}" oninput="n=+this.value;update()">${[0,1].map(k=>`<button class="choice strategy" onclick="s=${k};update()">${t(l[11+k])}</button>`).join('')}<div class="actions"><button class="primary" onclick="run()">${play}${t('شغّل المحاكاة|Run simulation')}</button><button onclick="resetLab()">${t('إعادة ضبط|Reset')}</button></div></div>
<div class="panel" id="output" aria-live="polite"></div></div><div id="explain"></div>`}
function update(){
$('#num').textContent=n;document.querySelectorAll('.strategy').forEach((el,k)=>{el.classList.toggle('on',k===s);el.setAttribute('aria-pressed',k===s)})
$('#output').innerHTML=`<div style="--c:${palettes[idx][0]}">${cover(idx)}</div><h3 style="margin-top:16px">${t('إيه اللي هيحصل؟|What will happen?')}</h3><p>${t(labs[idx][13])} · ${t('شغّل التجربة عشان تشوف النتيجة.|Run the experiment to see the result.')}</p>${prev?t('آخر نتيجة|Last result')+' · '+prev.v:''}`
$('#explain').innerHTML=''}
function resetLab(){n=labs[idx][10];s=0;answer=-1;prev=null;solved=false;render()}
function run(){
let l=labs[idx],v=l[14](n,s),win=l[16](n,s,v),old=prev;prev={n,s,v,old:old&&{n:old.n,s:old.s,v:old.v}};answer=-1;solved=win;result()
if(innerWidth<=920)$('#output').scrollIntoView({block:'nearest'})}
function result(){
let l=labs[idx],{v,old}=prev,base=l[14](n,0),mx=Math.max(1,base,v,old?.v||0)
function bar(label,val,col){return `<div class="row"><span>${label}</span><b>${val}</b></div><div class="meter"><i style="--c:${col};width:${100*val/mx}%;animation:enter .5s"></i></div>`}
$('#output').innerHTML=`<h3 class="${solved?'ok':'bad'}">${t(solved?'✓ حقّقت الهدف|✓ Target reached':'لسه الهدف متحققش|Target not met yet')}</h3><p>${t(l[13])}</p>${bar(t('قبل التعديل بنفس الحمل|Baseline at same input'),base,'#9b86ed')}${bar(t(l[11+s]),v,solved?'#bcfa6b':'#ff958d')}${old?bar(t('المحاولة السابقة|Previous run')+' ('+old.n+')',old.v,'#828099'):''}<small>${t('دي محاكاة تعليمية مبسطة. الأرقام مش قياسات من الشركة.|Simplified simulation. Values are not company measurements.')}</small><p>${t(solved?'كمّل لسؤال المراجعة تحت.|Continue to the quiz below.':l[15])}</p>`
$('#explain').innerHTML=`<div class="pair"><div class="panel"><h3>${t('ليه ده حصل؟|Why it happened')}</h3><p>${t(l[17])}</p><h3>${t('في بيئة الإنتاج|In production')}</h3><p>${t(l[18])}</p><small>${t('مقتطف توضيحي للفكرة|Illustrative snippet')}</small><pre></pre></div><div class="panel"><h3>${l[0]}</h3><p>${t(l[19])}</p><a href="${l[1]}" target="_blank" rel="noopener">${t('اقرأ المصدر الأصلي|Read original source')}</a><div id="quiz" style="margin-top:26px"></div></div></div>`
$('pre').textContent=l[24];if(solved)quiz()}
function quiz(){
let l=labs[idx],ok=answer===21
$('#quiz').innerHTML=`<h3>${t(l[20])}</h3>${(idx%2?[21,22]:[22,21]).map(k=>`<button class="choice ${answer===k?'on':''}" onclick="choose(${k})" ${ok?'disabled':''}>${t(l[k])}</button>`).join('')}${answer<0?'':`<b class="${ok?'ok':'bad'}">${t(ok?'✓ إجابة صح |✓ Correct':'راجع اختيارك|Try again')}</b><p>${t(l[23])}</p>`}${ok?`<button class="primary" onclick="go(${next()<0?"'progress'":next()})">${t(next()<0?'شوف نتيجتك|See your score':'المعمل التالي|Next lab')}</button>`:''}`}
function choose(k){answer=k;if(k===21&&!done.includes(idx)){done.push(idx);try{localStorage.stackDone=JSON.stringify(done)}catch{}head(1)}quiz()}
function render(){
let hash=location.hash.slice(1),i=/^lab-[0-5]$/.test(hash)?+hash.slice(-1):-1,tab=Math.max(routes.indexOf(hash),0)
if(i!==idx){idx=i;prev=null;answer=-1;s=0;solved=false;if(i>=0)n=labs[i][10]}
head(i>=0?1:tab)
if(i<0&&tab===0){$('main').innerHTML=studio();return}
$('main').innerHTML=(i>=0?'<div class="section">'+lab(labs[i])+'</div>':tab===2?`<h1 class="section">${t(navs[2])}</h1><p>${t('اختار قصة، اقرأ المصدر الهندسي، وجرّب الفكرة في المعمل.|Explore an engineering account, then test the idea in a lab.')}</p><div class="grid">${labs.map((l,i)=>card(l,i,true)).join('')}</div>`:tab===3?'<div class="section">'+progress()+'</div>':home())+`<footer>StackLab &nbsp; / &nbsp; ${t('مسار تصميم الأنظمة · مستوحى من|System design track · Inspired by')} <a href="https://dataintensive.net/" target="_blank" rel="noopener">Designing Data-Intensive Applications</a></footer>`
if(i>=0){update();if(prev&&prev.n===n&&prev.s===s)result()}}
window.onhashchange=()=>{render();scrollTo(0,0)};render()

