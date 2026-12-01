const $=id=>document.getElementById(id);
const KEY='rachaLibre.v2';
const def={start:Date.now(),best:0,relapses:[],checks:[],reasons:[],rules:[],habits:{},wins:0,letter:'',pin:'',lang:null,theme:null};
let S=Object.assign({},def,JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('racha')||'{}'));
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const DAY=864e5;
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nav=(navigator.language||'es').slice(0,2);
S.lang=S.lang||(nav=='ca'?'me':nav=='en'?'en':'es');
S.theme=S.theme||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
const t=k=>(I18N[S.lang]&&I18N[S.lang][k])||I18N.es[k]||k;
const days=()=>(Date.now()-S.start)/DAY;
const GOALS=[1,3,7,14,30,60,90,180,365];
const TRIG=['stress','boredom','lonely','night','tired','social','alone'];
const HAB=['water','sport','sleep','nophone','outside'];

function applyTheme(){document.documentElement.dataset.theme=S.theme;$('themeBtn').textContent=S.theme=='dark'?'☀️':'🌙';document.querySelector('meta[name=theme-color]').content=S.theme=='dark'?'#0f172a':'#f1f5f9'}
function applyLang(){document.documentElement.lang=S.lang=='me'?'ca':S.lang;$('lang').value=S.lang;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('reason').placeholder=t('reasonPH');$('rule').placeholder=t('rulePH');$('note').placeholder=t('notePH');$('letter').placeholder=t('letterPH');$('newPin').placeholder=t('pinPH');
 $('mood').innerHTML=[1,2,3,4,5].map(i=>`<option value="${i}" ${i==3?'selected':''}>${t('mood'+i)}</option>`).join('');
 $('urge').innerHTML=[0,1,2,3].map(i=>`<option value="${i}">${t('urge'+i)}</option>`).join('');
 const sel=[...document.querySelectorAll('#trig .on')].map(e=>e.dataset.k);
 $('trig').innerHTML=TRIG.map(k=>`<span class="chip ${sel.includes(k)?'on':''}" data-k="${k}">${t('tr_'+k)}</span>`).join('');
 document.querySelectorAll('#trig .chip').forEach(c=>c.onclick=()=>c.classList.toggle('on'));
 const q=I18N[S.lang].quotes;$('quote').textContent=q[new Date().getDate()%q.length];
 renderAll()}

function render(){
 const d=days(),ms=Date.now()-S.start;
 $('days').textContent=Math.floor(d);
 $('hms').textContent=`${Math.floor(ms/36e5)%24}h ${Math.floor(ms/6e4)%60}m ${Math.floor(ms/1e3)%60}s`;
 if(d>S.best){S.best=d;save()}
 $('best').textContent=Math.floor(S.best);$('total').textContent=S.relapses.length;$('hours').textContent=Math.floor(d);
 const g=GOALS.find(x=>x>d)||365,p=GOALS[GOALS.indexOf(g)-1]||0,pr=Math.min(1,(d-p)/(g-p));
 $('nextTxt').textContent=t('left').replace('{n}',Math.ceil(g-d)).replace('{g}',g);
 $('nextBar').style.width=pr*100+'%';$('rfg').style.strokeDashoffset=326.7*(1-pr);
 $('badges').innerHTML=GOALS.map(x=>`<span class="badge ${d>=x?'on':''}">${d>=x?'🏅':'🔒'} ${x} ${t('daysShort')}</span>`).join('')}

function renderCal(){let h='',clean=0;const td=new Date();td.setHours(0,0,0,0);
 for(let i=59;i>=0;i--){const a=td.getTime()-i*DAY,b=a+DAY;const bad=S.relapses.some(r=>r.t>=a&&r.t<b),ok=!bad&&b>S.start;
  if(i<30&&ok)clean++;h+=`<span class="${bad?'bad':ok?'ok':''}" title="${new Date(a).toLocaleDateString()}"></span>`}
 $('cal').innerHTML=h;$('rate').textContent=Math.round(clean/30*100)+'%'}

function renderLog(){
 const it=[...S.checks.map(c=>({...c,k:'c'})),...S.relapses.map(r=>({...r,k:'r'}))].sort((a,b)=>b.t-a.t).slice(0,8);
 $('log').innerHTML=it.map(i=>i.k=='c'?`<li>📝 ${new Date(i.t).toLocaleString()} · ${t('mood'+i.mood).split(' ')[0]} · ${t('urgeS')} ${i.urge}/3 ${(i.trig||[]).map(k=>'#'+t('tr_'+k)).join(' ')} ${esc(i.note)}</li>`:`<li>🔴 ${new Date(i.t).toLocaleString()} · ${t('relapseWord')} ${esc(i.why)}</li>`).join('')}

function renderHabits(){const today=S.habits[dk(Date.now())]||[];
 $('habits').innerHTML=HAB.map(h=>`<label class="hab"><input type="checkbox" data-h="${h}" ${today.includes(h)?'checked':''}> ${t('h_'+h)}</label>`).join('');
 $('habBar').style.width=today.length/HAB.length*100+'%';
 document.querySelectorAll('[data-h]').forEach(c=>c.onchange=()=>{const k=dk(Date.now());let a=S.habits[k]||[];a=c.checked?[...a,c.dataset.h]:a.filter(x=>x!=c.dataset.h);S.habits[k]=a;save();renderHabits()})}

function renderChart(){const td=new Date();td.setHours(0,0,0,0);let s='';
 for(let i=13;i>=0;i--){const a=td.getTime()-i*DAY,b=a+DAY,cs=S.checks.filter(c=>c.t>=a&&c.t<b),x=10+(13-i)*21;
  if(cs.length){const u=Math.max(...cs.map(c=>+c.urge)),m=cs.reduce((z,c)=>z+ +c.mood,0)/cs.length;
   s+=`<rect x="${x}" y="${100-u*25}" width="12" height="${u*25}" rx="2" fill="#ef4444" opacity=".8"/><circle cx="${x+6}" cy="${100-m*18}" r="3.5" fill="#22c55e"/>`}
  s+=`<text x="${x+6}" y="112" text-anchor="middle">${new Date(a).getDate()}</text>`}
 $('chart').innerHTML='<line x1="5" y1="100" x2="295" y2="100" stroke="#64748b" stroke-width=".5"/>'+s}

function renderTStats(){const c={};S.checks.forEach(x=>(x.trig||[]).forEach(k=>c[k]=(c[k]||0)+1));S.relapses.forEach(r=>(r.trig||[]).forEach(k=>c[k]=(c[k]||0)+1));
 const e=Object.entries(c).sort((a,b)=>b[1]-a[1]),mx=e.length?e[0][1]:1;
 $('tstats').innerHTML=e.length?e.map(([k,v])=>`<div class="tr"><span style="width:110px">${t('tr_'+k)}</span><i style="width:${v/mx*140}px"></i>${v}</div>`).join(''):`<p class="small">${t('noData')}</p>`}

function renderLists(){
 $('reasons').innerHTML=S.reasons.map((r,i)=>`<li>${esc(r)} <a data-d="reasons" data-n="${i}">✕</a></li>`).join('');
 $('rules').innerHTML=S.rules.map((r,i)=>`<li>${esc(r)} <a data-d="rules" data-n="${i}">✕</a></li>`).join('');
 document.querySelectorAll('[data-d]').forEach(a=>a.onclick=()=>{S[a.dataset.d].splice(a.dataset.n,1);save();renderLists()});
 $('letter').value=S.letter}
function renderAll(){render();renderCal();renderLog();renderHabits();renderChart();renderTStats();renderLists();$('pinMsg').textContent=S.pin?t('pinOn'):t('pinOff')}

// Actions
$('saveStart').onclick=()=>{const v=$('start').value;if(v){S.start=new Date(v).getTime();save();renderAll()}};
$('relapseBtn').onclick=()=>{if(!confirm(t('relapseConfirm')))return;const why=prompt(t('relapseWhy'))||'';
 S.relapses.push({t:Date.now(),why});S.start=Date.now();save();renderAll()};
$('checkBtn').onclick=()=>{S.checks.push({t:Date.now(),mood:$('mood').value,urge:$('urge').value,note:$('note').value,trig:[...document.querySelectorAll('#trig .on')].map(e=>e.dataset.k)});
 $('note').value='';document.querySelectorAll('#trig .on').forEach(e=>e.classList.remove('on'));save();renderAll()};
$('addReason').onclick=()=>{const v=$('reason').value.trim();if(v){S.reasons.push(v);$('reason').value='';save();renderLists()}};
$('addRule').onclick=()=>{const v=$('rule').value.trim();if(v){S.rules.push(v);$('rule').value='';save();renderLists()}};
$('saveLetter').onclick=()=>{S.letter=$('letter').value;save()};
$('themeBtn').onclick=()=>{S.theme=S.theme=='dark'?'light':'dark';save();applyTheme()};
$('lang').onchange=e=>{S.lang=e.target.value;save();applyLang()};
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='racha-libre.json';a.click()};
$('impBtn').onclick=()=>$('imp').click();
$('imp').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(x=>{try{S=Object.assign({},def,JSON.parse(x));save();location.reload()}catch(_){alert('JSON error')}})};
$('wipe').onclick=()=>{if(confirm(t('wipeConfirm'))){localStorage.removeItem(KEY);localStorage.removeItem('racha');location.reload()}};

// PIN
async function hash(p){if(!crypto.subtle)return btoa(p);const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('rl:'+p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
$('setPin').onclick=async()=>{const p=$('newPin').value;if(p.length<4){alert(t('pinShort'));return}S.pin=await hash(p);$('newPin').value='';save();renderAll()};
$('rmPin').onclick=()=>{S.pin='';save();renderAll()};
$('unlockBtn').onclick=async()=>{if(await hash($('pinIn').value)===S.pin){$('lock').hidden=true;$('pinIn').value=''}else $('pinErr').textContent=t('wrongPin')};
$('pinIn').onkeydown=e=>{if(e.key=='Enter')$('unlockBtn').click()};

// Panic
let bt,cdt;
const newAction=()=>{const a=I18N[S.lang].actions;$('action').textContent=a[Math.floor(Math.random()*a.length)]};
function openPanic(){$('panic').hidden=false;newAction();
 $('pr').innerHTML=(S.reasons.length?S.reasons:[t('noReasons')]).map(r=>`<li>${esc(r)}</li>`).join('');
 $('pletter').textContent=S.letter?'✉️ '+S.letter:'';$('pd').textContent=Math.floor(days());
 let left=600;clearInterval(cdt);cdt=setInterval(()=>{left--;$('cd').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(left<=0){clearInterval(cdt);$('cd').textContent=t('waveDone')}},1000);
 const c=$('circle'),ph=[['inhale',1.5,4000],['hold',1.5,4000],['exhale',1,6000]];let st=0;
 (function run(){const [k,sc,du]=ph[st%3];c.textContent=t(k);c.style.transitionDuration=du+'ms';c.style.transform='scale('+sc+')';st++;bt=setTimeout(run,du)})()}
function closePanic(){$('panic').hidden=true;clearTimeout(bt);clearInterval(cdt);$('circle').style.transform='scale(1)'}
$('panicBtn').onclick=openPanic;$('closeP').onclick=closePanic;$('otherAct').onclick=newAction;
$('won').onclick=()=>{S.wins++;save();alert(t('wonMsg').replace('{n}',S.wins));closePanic()};
document.addEventListener('keydown',e=>{if(e.key=='Escape')closePanic()});

// Init
$('start').value=new Date(S.start-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16);
applyTheme();applyLang();setInterval(render,1000);
if(S.pin)$('lock').hidden=false;
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');