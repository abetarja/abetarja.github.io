const T=window.T,H=new URLSearchParams(location.hash.slice(1));
const S={name:cleanName(H.get('n')||'')||'',sex:/^[mf]$/.test(H.get('s'))?H.get('s'):'',lang:document.documentElement.lang==='sq'?({de:'de',it:'it',fr:'fr'})[navigator.language.slice(0,2)]||'en':T.home,nl:document.documentElement.lang,gm:'gjyshe',gp:'gjysh',paper:defPaper()};
const eff=()=>({...S,sex:S.sex||'f',name:S.name.trim()||(S.sex==='m'?'Dritan':'Shqipe'),gm:S.gm.trim()||'gjyshe'});
const pages=s=>[P.name(s),P.letters(s),P.letter(s,'gm'),P.chart(s)].map(h=>h.replace('>Abetarja ime</footer>','>abetarja.github.io</footer>'));
function draw(){const s=eff(),pp=pages(s);$('#pv').className=s.paper==='Letter'?'pv letter':'pv';$('#pv').innerHTML=pp.map(h=>sheet(h,s.paper)).join('');fit();names(s);
 const q=new URLSearchParams();if(S.name.trim()){q.set('n',S.name.trim());if(S.sex)q.set('s',S.sex)}history.replaceState(null,'',q.toString()?'#'+q:location.pathname);
 $$('.top nav a').forEach(a=>{a.hash=q.toString()});const z=new URL('../'.repeat(T.depth)+'zeri/',location.href);if(S.name.trim())z.hash=q;$('#rec').href=z;
 $('#wa').href='https://wa.me/?text='+encodeURIComponent(`Përshëndetje! Po bëjmë${S.name.trim()?` për fëmijën tonë, ${S.name.trim()},`:''} një abetare që flet. A mund t’i thuash fjalët me zërin tënd? Hape këtë link në telefon, dhe pastaj ma dërgo skedarin: ${z}`)}
function names(s){const ls=splitName(s.name).filter(l=>byLetter[l]);$('#tl').innerHTML=ls.map((l,i)=>`<button type="button" data-l="${l}" style="--t:${TINT[i%6]};--c:${COL[i%6]}">${ico(byLetter[l][2])}<b>${l}</b><span>${byLetter[l][1]}</span></button>`).join('')}
autoPrint=()=>{const s=eff();return[pages(s),s.paper]};$('#n').value=S.name;$$('[name=sx]').forEach(r=>{r.checked=r.value===S.sex;r.onchange=()=>{S.sex=r.value;$('#sx0').textContent='';draw()}});
$('#n').oninput=e=>{S.name=cleanName(e.target.value);if(e.target.value!==S.name)e.target.value=S.name;draw()};$('#gm').oninput=e=>{S.gm=cleanName(e.target.value);draw()};
$('#hl').value=S.lang;$('#hl').onchange=e=>{S.lang=e.target.value;draw()};$('#pp').value=S.paper;$('#pp').onchange=e=>{S.paper=e.target.value;draw()};
PDF.base='../'.repeat(T.depth)+'a/';$('#f').onsubmit=e=>{e.preventDefault();if(S.name.trim()&&!S.sex){$('#sx0').textContent=T.who;$('[name=sx]').focus();return}document.activeElement.blur();const s=eff();getPdf(()=>pages(s),s.paper,'Abetarja '+s.name,T.pd)};
$('#tl').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const r=await V.play(b.dataset.l);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');$('#vm').textContent=r==='none'?T.noVoice:r==='tts'?T.tts:''};
$('#vf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=await V.unpack(f,w=>confirm(T.same.replace('{w}',w)));$('#vm').textContent=r?(r.saved?'':T.nosave+' ')+T.gotVoice.replace('{w}',r.who).replace('{n}',r.n):T.badFile};
addEventListener('resize',fit);V.load();draw();zoomPages($('#pv'));offline('../'.repeat(T.depth)||'./');document.fonts.ready.then(fit);
