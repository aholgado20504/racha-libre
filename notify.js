(function(){
const M={
es:{nTitle:'Notificaciones',nOn:'Activar recordatorios',nEvery:'Cada cuántas horas',nFrom:'Desde las (hora)',nTo:'Hasta las (hora)',nTest:'Probar notificación',nDenied:'Permiso denegado. Actívalo en los ajustes del navegador.',nUnsup:'Tu navegador no admite notificaciones.',nOk:'Recordatorios activados.',nOff:'Recordatorios desactivados.',
nHint:'Los avisos son discretos y no mencionan el tema. Sin servidor, solo se garantizan mientras la app esté abierta o instalada y activa en segundo plano.',nName:'Racha Libre',
nMsgs:['Llevas {n} días. ¡Sigue así! 🔥','Haz tu check-in de hoy ✅','Bebe agua y estira las piernas 💧','Recuerda tus razones. Tú puedes 💪','Buen momento para salir a caminar 🚶','Respira hondo: 4-4-6 🌬️','Si te cuesta, recuerda que tienes el botón del pánico 🚨','Hoy elijo al yo del futuro.']},
me:{nTitle:'Notificacions',nOn:'Activar recordatoris',nEvery:'Cada quantes hores',nFrom:'Des de ses (hora)',nTo:'Fins a ses (hora)',nTest:'Provar notificació',nDenied:'Permís denegat. Activa\'l a ses opcions des navegador.',nUnsup:'Es teu navegador no admet notificacions.',nOk:'Recordatoris activats.',nOff:'Recordatoris desactivats.',
nHint:'Els avisos són discrets i no parlen des tema. Sense servidor, només es garanteixen mentre s\'aplicació estigui oberta o instal·lada i activa en segon pla.',nName:'Ratxa Lliure',
nMsgs:['Du {n} dies. Segueix així! 🔥','Fes sa revisió d\'avui ✅','Beu aigua i estira ses cames 💧','Recorda ses teves raons. Pots 💪','Bon moment per sortir a caminar 🚶','Respira fort: 4-4-6 🌬️','Si te costa, recorda que tens es botó de pànic 🚨','Avui trii es jo des futur.']},
en:{nTitle:'Notifications',nOn:'Enable reminders',nEvery:'Every how many hours',nFrom:'From (hour)',nTo:'Until (hour)',nTest:'Test notification',nDenied:'Permission denied. Enable it in your browser settings.',nUnsup:'Your browser does not support notifications.',nOk:'Reminders enabled.',nOff:'Reminders disabled.',
nHint:'Alerts are discreet and never mention the topic. Without a server, they are only guaranteed while the app is open or installed and active in the background.',nName:'Free Streak',
nMsgs:['You are at {n} days. Keep going! 🔥','Do your check-in today ✅','Drink water and stretch your legs 💧','Remember your reasons. You can do it 💪','Good time for a walk 🚶','Breathe deeply: 4-4-6 🌬️','If it gets hard, remember the panic button 🚨','Today I choose my future self.']}};
for(const l in M)Object.assign(I18N[l],M[l]);
S.notif=Object.assign({on:false,every:3,from:9,to:23,last:0},S.notif||{});
const N=S.notif,supported='Notification' in window;
const sec=document.createElement('section');sec.className='card';sec.id='notifCard';
sec.innerHTML='<h2>🔔 <span data-i="nTitle"></span></h2><label class="hab"><input type="checkbox" id="nOn"> <span data-i="nOn"></span></label>'+
'<label class="small" data-i="nEvery"></label><select id="nEvery">'+[1,2,3,4,6,8,12].map(h=>'<option value="'+h+'">'+h+' h</option>').join('')+'</select>'+
'<div class="row"><div><label class="small" data-i="nFrom"></label><input type="number" id="nFrom" min="0" max="23"></div><div><label class="small" data-i="nTo"></label><input type="number" id="nTo" min="0" max="23"></div></div>'+
'<button class="sec" id="nTest" data-i="nTest"></button><p class="small" id="nMsg"></p><p class="small" data-i="nHint"></p>';
document.querySelector('main').insertBefore(sec,document.querySelector('footer'));
$('nOn').checked=N.on;$('nEvery').value=N.every;$('nFrom').value=N.from;$('nTo').value=N.to;
const st=()=>{if(S.notif!==N)Object.assign(S.notif,N);save()};
async function send(){
 const ms=I18N[S.lang].nMsgs,body=ms[Math.floor(Math.random()*ms.length)].replace('{n}',Math.floor(days()));
 const o={body,icon:'icon.svg',tag:'racha'};
 try{const r=await navigator.serviceWorker.ready;await r.showNotification(t('nName'),o)}catch(_){try{new Notification(t('nName'),o)}catch(__){}}}
async function ensure(){if(!supported){$('nMsg').textContent=t('nUnsup');return false}
 if(Notification.permission!=='granted')await Notification.requestPermission();
 if(Notification.permission!=='granted'){$('nMsg').textContent=t('nDenied');return false}return true}
$('nOn').onchange=async e=>{if(e.target.checked){if(!(await ensure())){e.target.checked=false;N.on=false;st();return}N.on=true;N.last=Date.now();$('nMsg').textContent=t('nOk')}else{N.on=false;$('nMsg').textContent=t('nOff')}st()};
$('nEvery').onchange=e=>{N.every=+e.target.value;st()};
$('nFrom').onchange=e=>{N.from=Math.min(23,Math.max(0,+e.target.value||0));st()};
$('nTo').onchange=e=>{N.to=Math.min(23,Math.max(0,+e.target.value||0));st()};
$('nTest').onclick=async()=>{if(await ensure())send()};
function inWindow(){const h=new Date().getHours();return N.from<=N.to?(h>=N.from&&h<=N.to):(h>=N.from||h<=N.to)}
function tick(){if(!N.on||!supported||Notification.permission!=='granted'||!inWindow())return;
 if(Date.now()-N.last>=N.every*36e5){N.last=Date.now();st();send()}}
setInterval(tick,30000);document.addEventListener('visibilitychange',tick);tick();
applyLang();
})();