(function(){
const M={
es:{fRank:'Rango',fNextRank:'Siguiente: {r} en {n} días',fTipT:'Consejo del día',
ranks:['Recién llegado','Primer paso','Constante','Semana fuerte','Imparable','Mes de acero','Mente de hierro','Leyenda','Maestro','Libre'],
tips:[['Los primeros días son los más duros: elimina disparadores (marcadores, sesiones abiertas) y deja el móvil lejos de la cama.','Cuando llegue el impulso, espera 10 minutos antes de decidir nada. Suele bajar solo.'],
['Planifica las horas de riesgo (noche, aburrimiento) con una actividad concreta.','Duerme a horas fijas: el cansancio baja la fuerza de voluntad.'],
['Revisa tus disparadores en las estadísticas y prepara una respuesta para el más frecuente.','Sustituye el hábito, no solo lo quites: ejercicio, proyectos y tiempo con gente.'],
['No te confíes: las recaídas pueden llegar con rachas largas. Mantén el bloqueo activo.','Dedica el tiempo recuperado a un proyecto tuyo: programar, montar un PC, practicar redes.'],
['Ya tienes una identidad nueva. Comparte lo aprendido con alguien que lo necesite.','Sigue con tus hábitos: la constancia sostiene la racha.']],
qx:['Caer no es fracasar; quedarse en el suelo sí.','Pequeños pasos cada día.','Tu futuro yo te lo agradecerá.','Lo difícil de hoy es lo fácil de mañana.','Una decisión a la vez.'],
fMap:'Mapa de 90 días',fMapLeg:'Verde = día completado · Borde = hoy',fTl:'Línea de tiempo',fStart:'Inicio de la racha',fMile:'Hito: {g} días',
fJ:'Diario',fJPH:'Escribe lo que quieras: pensamientos, victorias, lo que has aprendido...',fAdd:'Añadir',fNone:'Nada todavía.',
fC:'Contadores propios',fCPH:'Nombre (ej: sin redes, sin azúcar)',fReset:'¿Reiniciar este contador?',fDel:'¿Borrar?',
fV:'Vídeos de motivación',fVT:'Título',fVU:'Enlace (https://...)',fVHint:'Se mostrarán en el botón del pánico.',
fA:'Biblioteca',arts:[['Surfear el impulso','Un impulso sube, llega a su máximo y baja. Obsérvalo sin obedecerlo: respira, nombra lo que sientes y espera. Suele durar entre 10 y 20 minutos.'],['Conoce tus disparadores','Estrés, aburrimiento, soledad y cansancio son disparadores habituales. Anótalos en el check-in y mira cuáles se repiten para preparar un plan.'],['Crea fricción','Haz que recaer sea difícil: bloqueo DNS, móvil fuera del dormitorio, PC en zona común, cerrar sesión en redes por la noche.'],['Qué hacer tras una recaída','Una recaída no borra lo aprendido. Regístrala, anota qué la provocó, ajusta tu plan y vuelve a empezar sin castigarte.']],
fB:'Guía para bloquear sitios',fBn:'Esta web no puede bloquear sitios por sí sola, pero estas herramientas sí:',
blk:['Android: Ajustes → Red e Internet → DNS privado → nombre de host: adult-filter-dns.cleanbrowsing.org','Para toda la casa: configura el filtro Adult de CleanBrowsing (cleanbrowsing.org) en tu router.','Activa SafeSearch en Google y el modo restringido en YouTube.','Limita o bloquea las apps que te disparan con Bienestar digital o el control parental.','Opcional: Pi-hole con listas para adultos. Pide a alguien de confianza que guarde la contraseña.']},

me:{fRank:'Rang',fNextRank:'Següent: {r} d\'aquí a {n} dies',fTipT:'Consell des dia',
ranks:['Acabat d\'arribar','Primer pas','Constant','Setmana forta','Imparable','Mes d\'acer','Ment de ferro','Llegenda','Mestre','Lliure'],
tips:[['Els primers dies són els més durs: lleva desencadenants (marcadors, sessions obertes) i deixa es mòbil lluny des llit.','Quan arribi s\'impuls, espera 10 minuts abans de decidir res. Sol baixar tot sol.'],
['Planifica ses hores de risc (nit, avorriment) amb una activitat concreta.','Dorm a hores fixes: es cansament baixa sa força de voluntat.'],
['Mira es teus desencadenants a ses estadístiques i prepara una resposta per an es més freqüent.','Substitueix s\'hàbit, no el llevis i prou: exercici, projectes i temps amb gent.'],
['No et confiïs: ses recaigudes poden arribar amb ratxes llargues. Mantén es bloqueig actiu.','Dedica es temps recuperat a un projecte teu: programar, muntar un PC, practicar xarxes.'],
['Ja tens una identitat nova. Comparteix lo que has après amb qui ho necessiti.','Segueix amb es teus hàbits: sa constància sosté sa ratxa.']],
qx:['Caure no és fracassar; quedar-se an terra, sí.','Petits passos cada dia.','Es teu jo des futur t\'ho agrairà.','Lo difícil d\'avui és lo fàcil de demà.','Una decisió a sa vegada.'],
fMap:'Mapa de 90 dies',fMapLeg:'Verd = dia complet · Vora = avui',fTl:'Línia de temps',fStart:'Inici de sa ratxa',fMile:'Fita: {g} dies',
fJ:'Diari',fJPH:'Escriu lo que vulguis: pensaments, victòries, lo que has après...',fAdd:'Afegir',fNone:'Encara res.',
fC:'Comptadors propis',fCPH:'Nom (p. ex.: sense xarxes, sense sucre)',fReset:'Reiniciar aquest comptador?',fDel:'Esborrar?',
fV:'Vídeos de motivació',fVT:'Títol',fVU:'Enllaç (https://...)',fVHint:'Es mostraran an es botó de pànic.',
fA:'Biblioteca',arts:[['Surfejar s\'impuls','Un impuls puja, arriba an es màxim i baixa. Observa\'l sense obeir-lo: respira, anomena lo que sents i espera. Sol durar entre 10 i 20 minuts.'],['Coneix es teus desencadenants','Estrès, avorriment, solitud i cansament són desencadenants habituals. Anota\'ls a sa revisió i mira quins es repeteixen per preparar un pla.'],['Crea fricció','Fes que recaure sigui difícil: bloqueig DNS, mòbil fora de sa cambra, PC en zona comuna, tancar sessió a ses xarxes de nit.'],['Què fer després d\'una recaiguda','Una recaiguda no esborra lo que has après. Registra-la, anota què l\'ha provocada, ajusta es teu pla i torna a començar sense castigar-te.']],
fB:'Guia per bloquejar llocs',fBn:'Aquesta web no pot bloquejar llocs per ella sola, però aquestes eines sí:',
blk:['Android: Ajustaments → Xarxa i Internet → DNS privat → nom de host: adult-filter-dns.cleanbrowsing.org','Per a tota sa casa: configura es filtre Adult de CleanBrowsing (cleanbrowsing.org) an es router.','Activa SafeSearch a Google i es mode restringit a YouTube.','Limita o bloqueja ses apps que et desencadenen amb Benestar digital o es control parental.','Opcional: Pi-hole amb llistes per a adults. Demana a algu de confiança que guardi sa contrasenya.']},

en:{fRank:'Rank',fNextRank:'Next: {r} in {n} days',fTipT:'Tip of the day',
ranks:['Newcomer','First step','Steady','Strong week','Unstoppable','Steel month','Iron mind','Legend','Master','Free'],
tips:[['The first days are the hardest: remove triggers (bookmarks, open sessions) and keep your phone away from your bed.','When an urge hits, wait 10 minutes before deciding anything. It usually fades on its own.'],
['Plan your risky hours (night, boredom) with a specific activity.','Sleep at regular times: tiredness lowers willpower.'],
['Check your triggers in the statistics and prepare a response for the most frequent one.','Replace the habit, do not just remove it: exercise, projects and time with people.'],
['Do not get overconfident: relapses can come after long streaks. Keep your blocker active.','Spend the reclaimed time on your own project: coding, building a PC, practicing networking.'],
['You now have a new identity. Share what you learned with someone who needs it.','Keep your habits going: consistency sustains the streak.']],
qx:['Falling is not failing; staying down is.','Small steps every day.','Your future self will thank you.','Today\'s hard is tomorrow\'s easy.','One decision at a time.'],
fMap:'90-day map',fMapLeg:'Green = completed day · Outline = today',fTl:'Timeline',fStart:'Streak started',fMile:'Milestone: {g} days',
fJ:'Journal',fJPH:'Write anything: thoughts, wins, what you have learned...',fAdd:'Add',fNone:'Nothing yet.',
fC:'Custom counters',fCPH:'Name (e.g. no social media, no sugar)',fReset:'Reset this counter?',fDel:'Delete?',
fV:'Motivation videos',fVT:'Title',fVU:'Link (https://...)',fVHint:'They will appear on the panic screen.',
fA:'Library',arts:[['Urge surfing','An urge rises, peaks and falls. Observe it without obeying: breathe, name what you feel and wait. It usually lasts 10 to 20 minutes.'],['Know your triggers','Stress, boredom, loneliness and tiredness are common triggers. Log them in the check-in and see which repeat so you can plan.'],['Add friction','Make relapsing hard: DNS blocking, phone out of the bedroom, PC in a shared room, logging out of social media at night.'],['What to do after a relapse','A relapse does not erase what you learned. Log it, note the trigger, adjust your plan and start again without punishing yourself.']],
fB:'Site-blocking guide',fBn:'This website cannot block sites by itself, but these tools can:',
blk:['Android: Settings → Network & internet → Private DNS → hostname: adult-filter-dns.cleanbrowsing.org','Whole home: set up the CleanBrowsing Adult filter (cleanbrowsing.org) on your router.','Turn on SafeSearch in Google and restricted mode in YouTube.','Limit or block trigger apps with Digital Wellbeing or parental controls.','Optional: Pi-hole with adult blocklists. Ask someone you trust to keep the password.']}};
for(const l in M){Object.assign(I18N[l],M[l]);I18N[l].quotes.push(...M[l].qx)}
S.journal=S.journal||[];S.counters=S.counters||[];S.videos=S.videos||[];
const RK=[0,1,3,7,14,30,60,90,180,365];
const st=document.createElement('style');st.textContent='.map{display:grid;grid-template-columns:repeat(15,1fr);gap:4px}.map span{aspect-ratio:1;border-radius:4px;background:var(--in);font-size:.6rem;display:flex;align-items:center;justify-content:center;color:var(--mut)}.map .ok{background:var(--ac);color:var(--acT)}.map .now{outline:2px solid var(--ac)}details{margin:8px 0}summary{cursor:pointer;font-weight:600}.crow{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0}.crow a,li a{cursor:pointer}';document.head.appendChild(st);
const foot=document.querySelector('footer'),main=document.querySelector('main');
const mk=(id,html,after)=>{const s=document.createElement('section');s.className='card';s.id=id;s.innerHTML=html;if(after)after.insertAdjacentElement('afterend',s);else main.insertBefore(s,foot)};
mk('fToday','<h2>🎖️ <span data-i="fRank"></span>: <b id="rankName"></b></h2><div class="small" id="rankNext"></div><h2 class="mt">💡 <span data-i="fTipT"></span></h2><p id="tipTxt"></p>',document.querySelector('.hero'));
mk('fMapC','<h2>🗺️ <span data-i="fMap"></span></h2><div class="map" id="map"></div><p class="small" data-i="fMapLeg"></p>');
mk('fTlC','<h2>🕓 <span data-i="fTl"></span></h2><ul id="tl"></ul>');
mk('fJC','<h2>📓 <span data-i="fJ"></span></h2><textarea id="jText" rows="3"></textarea><button id="jAdd" data-i="fAdd"></button><ul id="jList"></ul>');
mk('fCC','<h2>⏱️ <span data-i="fC"></span></h2><div class="row"><input id="cName" maxlength="40"><button class="fx" id="cAdd" data-i="fAdd"></button></div><div id="cList"></div>');
mk('fVC','<h2>🎬 <span data-i="fV"></span></h2><div class="row"><input id="vT" maxlength="60"><input id="vU"><button class="fx" id="vAdd" data-i="fAdd"></button></div><p class="small" data-i="fVHint"></p><ul id="vList"></ul>');
mk('fAC','<h2>📚 <span data-i="fA"></span></h2><div id="arts"></div>');
mk('fBC','<h2>🚫 <span data-i="fB"></span></h2><p class="small" data-i="fBn"></p><ol id="blk"></ol>');
const pv=document.createElement('div');pv.className='card left';pv.id='pvid';pv.hidden=true;$('won').parentElement.insertAdjacentElement('beforebegin',pv);
const L=()=>I18N[S.lang];
function fr(){
 const d=days(),fd=Math.floor(d),names=L().ranks;let idx=0;RK.forEach((g,i)=>{if(d>=g)idx=i});
 $('rankName').textContent=names[idx];
 $('rankNext').textContent=idx<9?t('fNextRank').replace('{r}',names[idx+1]).replace('{n}',Math.ceil(RK[idx+1]-d)):'';
 const ph=d<3?0:d<14?1:d<30?2:d<90?3:4,tp=L().tips[ph];$('tipTxt').textContent=tp[fd%tp.length];
 let m='';for(let i=0;i<90;i++)m+='<span class="'+(i<fd?'ok':i==fd?'now':'')+'">'+(i+1)+'</span>';$('map').innerHTML=m;
 const ev=[{t:S.start,x:t('fStart')},...S.relapses.map(r=>({t:r.t,x:'🔴 '+t('relapseWord')+' '+esc(r.why)})),...RK.slice(1).filter(g=>d>=g).map(g=>({t:S.start+g*DAY,x:'🏅 '+t('fMile').replace('{g}',g)}))].sort((a,b)=>b.t-a.t).slice(0,12);
 $('tl').innerHTML=ev.map(e=>'<li><span class="small">'+new Date(e.t).toLocaleDateString()+'</span> '+e.x+'</li>').join('');
 $('jText').placeholder=t('fJPH');$('cName').placeholder=t('fCPH');$('vT').placeholder=t('fVT');$('vU').placeholder=t('fVU');
 $('jList').innerHTML=S.journal.length?S.journal.slice().reverse().slice(0,15).map(j=>'<li><span class="small">'+new Date(j.t).toLocaleString()+'</span> <a data-jd="'+j.t+'">✕</a><br>'+esc(j.x)+'</li>').join(''):'<li class="small">'+t('fNone')+'</li>';
 document.querySelectorAll('[data-jd]').forEach(a=>a.onclick=()=>{if(confirm(t('fDel'))){S.journal=S.journal.filter(j=>j.t!=a.dataset.jd);save();fr()}});
 $('cList').innerHTML=S.counters.length?S.counters.map(c=>{const cd=(Date.now()-c.start)/DAY;return '<div class="crow"><span>'+esc(c.name)+'</span><b>'+Math.floor(cd)+' d '+Math.floor(cd*24)%24+' h</b><span><a data-cr="'+c.id+'">↺</a> <a data-cd="'+c.id+'">✕</a></span></div>'}).join(''):'<p class="small">'+t('fNone')+'</p>';
 document.querySelectorAll('[data-cr]').forEach(a=>a.onclick=()=>{if(confirm(t('fReset'))){S.counters.find(c=>c.id==a.dataset.cr).start=Date.now();save();fr()}});
 document.querySelectorAll('[data-cd]').forEach(a=>a.onclick=()=>{if(confirm(t('fDel'))){S.counters=S.counters.filter(c=>c.id!=a.dataset.cd);save();fr()}});
 $('vList').innerHTML=S.videos.length?S.videos.map((v,i)=>'<li><a href="'+esc(v.u)+'" target="_blank" rel="noopener">'+esc(v.t)+'</a> <a data-vd="'+i+'">✕</a></li>').join(''):'<li class="small">'+t('fNone')+'</li>';
 document.querySelectorAll('[data-vd]').forEach(a=>a.onclick=()=>{S.videos.splice(a.dataset.vd,1);save();fr()});
 $('arts').innerHTML=L().arts.map(a=>'<details><summary>'+a[0]+'</summary><p>'+a[1]+'</p></details>').join('');
 $('blk').innerHTML=L().blk.map(b=>'<li>'+b+'</li>').join('');
}
$('jAdd').onclick=()=>{const v=$('jText').value.trim();if(v){S.journal.push({t:Date.now(),x:v});$('jText').value='';save();fr()}};
$('cAdd').onclick=()=>{const v=$('cName').value.trim();if(v){S.counters.push({id:'k'+Date.now(),name:v,start:Date.now()});$('cName').value='';save();fr()}};
$('vAdd').onclick=()=>{const ti=$('vT').value.trim(),u=$('vU').value.trim();if(ti&&/^https?:\/\//i.test(u)){S.videos.push({t:ti,u});$('vT').value='';$('vU').value='';save();fr()}};
$('panicBtn').addEventListener('click',()=>{pv.hidden=!S.videos.length;pv.innerHTML='<h3>🎬 '+t('fV')+'</h3><ul>'+S.videos.map(v=>'<li><a href="'+esc(v.u)+'" target="_blank" rel="noopener">'+esc(v.t)+'</a></li>').join('')+'</ul>'});
const ra=renderAll;renderAll=function(){ra();fr()};
setInterval(fr,60000);
applyLang();
})();