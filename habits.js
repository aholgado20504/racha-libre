(function(){
const M={
es:{h_meditate:'Meditar 5 minutos',h_read:'Leer 15 minutos',h_study:'Estudiar o practicar algo (código, redes...)',h_meal:'Comer sano',h_friend:'Hablar con un amigo o familiar',h_tidy:'Ordenar mi espacio',h_gratitude:'Anotar algo bueno del día',h_gf:'Tener novia 💕',habNewPH:'Tu propio hábito (ej: tocar la guitarra)'},
me:{h_meditate:'Meditar 5 minuts',h_read:'Llegir 15 minuts',h_study:'Estudiar o practicar qualque cosa (codi, xarxes...)',h_meal:'Menjar sa',h_friend:'Parlar amb un amic o familiar',h_tidy:'Ordenar es meu espai',h_gratitude:'Anotar una cosa bona des dia',h_gf:'Tenir núvia 💕',habNewPH:'Es teu propi hàbit (p. ex.: tocar sa guitarra)'},
en:{h_meditate:'Meditate for 5 minutes',h_read:'Read for 15 minutes',h_study:'Study or practice something (code, networking...)',h_meal:'Eat healthy',h_friend:'Talk to a friend or family member',h_tidy:'Tidy my space',h_gratitude:'Write down something good from the day',h_gf:'Have a girlfriend 💕',habNewPH:'Your own habit (e.g. play guitar)'}};
for(const l in M)Object.assign(I18N[l],M[l]);
S.customHabits=S.customHabits||[];
const DEF=['water','sport','sleep','nophone','outside','meditate','read','study','meal','friend','tidy','gratitude','gf'];
const all=()=>[...DEF.map(id=>({id,name:t('h_'+id)})),...S.customHabits.map(h=>({id:h.id,name:h.name,custom:true}))];
function streak(id){let n=0,d=new Date();d.setHours(12,0,0,0);
 if(!(S.habits[dk(d)]||[]).includes(id))d=new Date(d-DAY);
 while((S.habits[dk(d)]||[]).includes(id)){n++;d=new Date(d-DAY)}return n}
renderHabits=function(){
 const k=dk(Date.now()),today=S.habits[k]||[],L=all();
 $('habits').innerHTML=L.map(h=>{const s=streak(h.id);
  return `<label class="hab"><input type="checkbox" data-h="${h.id}" ${today.includes(h.id)?'checked':''}> <span style="flex:1">${esc(h.name)}</span>${s>1?`<span class="small">🔥${s}</span>`:''}${h.custom?`<a data-hd="${h.id}" style="color:var(--red);cursor:pointer">✕</a>`:''}</label>`}).join('');
 $('habBar').style.width=L.filter(h=>today.includes(h.id)).length/L.length*100+'%';
 document.querySelectorAll('[data-h]').forEach(c=>c.onchange=()=>{let a=S.habits[k]||[];a=c.checked?[...a,c.dataset.h]:a.filter(x=>x!=c.dataset.h);S.habits[k]=a;save();renderHabits()});
 document.querySelectorAll('[data-hd]').forEach(a=>a.onclick=e=>{e.preventDefault();S.customHabits=S.customHabits.filter(h=>h.id!=a.dataset.hd);save();renderHabits()});
 const inp=$('habNew');if(inp)inp.placeholder=t('habNewPH');
};
$('habBar').parentElement.insertAdjacentHTML('afterend','<div class="row" style="margin-top:10px"><input id="habNew" maxlength="40"><button class="fx" id="habAdd" data-i="add"></button></div>');
const add=()=>{const v=$('habNew').value.trim();if(!v)return;S.customHabits.push({id:'c_'+Date.now(),name:v});$('habNew').value='';save();renderHabits()};
$('habAdd').onclick=add;$('habNew').onkeydown=e=>{if(e.key=='Enter')add()};
applyLang();
})();