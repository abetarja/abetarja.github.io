const D=JSON.parse(document.getElementById('d').textContent),{l,o,t:X,url:URL0,site}=D,$=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const now=new Date(),year=now.getFullYear()+(now.getMonth()>5?1:0);
// What people type is only ever shown as plain text. No links and no phone numbers, so a card can't be used to trick anyone
const clean=(s,n)=>{s=String(s||'');if(s.normalize)s=s.normalize('NFKC');let p;do{p=s;s=s.replace(/[\u0000-\u001f\u007f\u200b\u200c\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff]+/g,' ').replace(/(https?:|www\.)\S*/gi,'').replace(/@/g,' ').replace(/([^\s.。])[.。](?=[^\s\d.。]{2})/g,'$1. ').replace(/\+?\d[\d\s().-]{6,}\d/g,m=>m.replace(/\D/g,'').length>8?'':m).replace(/\s+/g,' ')}while(s!==p);return[...s].slice(0,n).join('')};
const enc=a=>btoa(String.fromCharCode(...new TextEncoder().encode(a.join('\n')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=h=>{try{const p=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(h.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))).split('\n');const r=[clean(p[0],24).trim(),clean(p[1],180).trim(),clean(p[2],32).trim()];return r[0]?r:null}catch(e){return null}};
const head=n=>X.h.replace('{y}',year).replace('{n}',()=>n);
let C={n:'',m:X.w[0],f:''};
// ---------- the sky ----------
const cv=$('#sky'),g=cv.getContext('2d');let W=0,H=0,P=[],raf=0,last=0,auto=0,born=0;const COL={ny:['#FFD36B','#FF7A6B','#7FE0D0','#FFF6E6','#B79CFF'],bd:['#FFF6E6','#7B4BB7','#1FA58C','#FFD36B','#D6336C'],mo:['#FF8FA6','#FFF6E6','#FFC94D','#F0567D','#C9A2F2'],lo:['#FFD0C4','#FFF1E0','#FF6F8D','#FFB25E'],mi:['#FFF6E6','#FFD36B','#FFC2C9','#C9D4FF']}[o],rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
function size(){const d=Math.min(2,devicePixelRatio||1),r=$('#card').getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
function burst(x,y,big=1){if(P.length>900)return;const c=pick(COL),c2=pick(COL),n=o==='ny'?Math.round(46*big):Math.round(16*big);if(o==='mo'){for(let i=0;i<3;i++)P.push({k:'fl',x:x+Math.cos(i*2.1+x)*(i?30:0),y:y+Math.sin(i*2.1+x)*(i?26:0),vx:0,vy:0,s:rnd(10,17),r:rnd(0,6),c:pick(COL),a:0,L:5});return go()}
 for(let i=0;i<n;i++){const a=i/n*6.283+rnd(-.05,.05),v=o==='ny'?rnd(.75,1)*(i%2?250:150)*big:rnd(40,190);P.push({k:o==='ny'?'sp':o==='bd'?'cf':o==='mi'?'st':'he',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o==='ny'?0:90),s:o==='ny'?rnd(1.8,3.2):rnd(5,11),r:rnd(0,6),w:rnd(-4,4),c:i%2?c:c2,a:0,L:rnd(1.1,1.9)*(o==='ny'?1:1.6)})}go()}
const heart=(x,y,s)=>{g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.9,y-s*1.1,x,y-s*.35);g.bezierCurveTo(x+s*.9,y-s*1.1,x+s*1.5,y-s*.1,x,y+s*.9);g.fill()};
function tick(T){raf=0;const d=Math.min(.04,(T-last)/1000||.016);last=T;g.clearRect(0,0,W,H);
 if(o==='ny'){for(let i=0;i<46;i++){g.globalAlpha=.25+.45*Math.abs(Math.sin(T/1400+i*2.1));g.fillStyle='#fff';g.beginPath();g.arc((i*i*37.7+i*97)%W,(i*i*13.9+i*61)%(H*.62),i%7?1:1.7,0,7);g.fill()}}
 if(auto&&T>auto&&!document.hidden){burst(rnd(.12,.88)*W,(o==='ny'?rnd(.07,.5):rnd(.42,.62))*H,o==='ny'?rnd(.7,1.15):.6);auto=T-born>16000?T+3200:T+rnd(550,1300)}
 if(o==='ny')g.globalCompositeOperation='lighter';P=P.filter(p=>(p.a+=d)<p.L);for(const p of P){const q=p.a/p.L;p.vy+=(p.k==='sp'?55:p.k==='fl'?0:p.k==='cf'?170:40)*d;const f=Math.pow(p.k==='sp'?.18:.45,d);p.vx*=f;if(p.k==='sp')p.vy*=f;p.x+=p.vx*d;p.y+=p.vy*d;p.r+=(p.w||0)*d;g.globalAlpha=q>.6?(1-q)/.4:1;g.fillStyle=p.c;
  if(p.k==='sp'){g.strokeStyle=p.c;g.lineWidth=p.s;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.07,p.y-p.vy*.07);g.stroke()}
  else if(p.k==='cf'){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.cos(p.a*7));g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()}
  else if(p.k==='he')heart(p.x,p.y,p.s*.8);
  else if(p.k==='st'){g.beginPath();for(let i=0;i<8;i++){const a=p.r+i*.785,R=i%2?p.s*.36:p.s;g.lineTo(p.x+Math.cos(a)*R,p.y+Math.sin(a)*R)}g.fill()}
  else{const z=p.s*Math.max(0,Math.min(1,p.a*4));for(let i=0;i<6;i++){g.beginPath();g.arc(p.x+Math.cos(p.r+i*1.047)*z*.75,p.y+Math.sin(p.r+i*1.047)*z*.75,z*.6,0,7);g.fill()}g.fillStyle='#F9B233';g.beginPath();g.arc(p.x,p.y,z*.48,0,7);g.fill()}}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';if(P.length||auto||o==='ny'&&!calm)go()}
function go(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=performance.now();go()}else if(AC)AC.suspend();if(!document.hidden&&AC&&playing)AC.resume()});
// ---------- a small music box. All three tunes are old enough to belong to everyone ----------
const TUNE={auld:'C4 1 F4 1.5 F4 .5 F4 1 A4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 F4 .5 A4 1 C5 1 D5 3 D5 1 C5 1.5 A4 .5 A4 1 F4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 D4 .5 D4 1 C4 1 F4 3',ode:'E4 1 E4 1 F4 1 G4 1 G4 1 F4 1 E4 1 D4 1 C4 1 C4 1 D4 1 E4 1 E4 1.5 D4 .5 D4 2 E4 1 E4 1 F4 1 G4 1 G4 1 F4 1 E4 1 D4 1 C4 1 C4 1 D4 1 E4 1 D4 1.5 C4 .5 C4 2',lull:'E4 .5 E4 .5 G4 1.5 E4 .5 E4 1 G4 2 E4 .5 G4 .5 C5 1 B4 1.5 A4 .5 A4 1 G4 1 D4 .5 E4 .5 F4 1 D4 1 D4 .5 E4 .5 F4 2 D4 .5 F4 .5 B4 .5 A4 .5 G4 1 B4 1 C5 2'};
let AC=null,playing=false,tm=0;const HZ=n=>440*2**(({C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2}[n[0]]+12*(n[1]-4)+12)/12);
function music(on){playing=on;$('#mu').setAttribute('aria-pressed',on);clearTimeout(tm);if(!on){if(AC)AC.suspend();return}const K=window.AudioContext||window.webkitAudioContext;if(!K)return;if(AC)AC.close();AC=new K();const n=TUNE[{ny:'auld',bd:'ode',mo:'ode'}[o]||'lull'].split(' '),b=o==='ny'?.5:o==='bd'?.38:.52;let at=AC.currentTime+.15;
 const out=AC.createGain();out.gain.value=.22;out.connect(AC.destination);for(let i=0;i<n.length;i+=2){const f=HZ(n[i]);for(const [m,v,d] of [[1,1,1.6],[3,.28,.5],[2,.35,.9]]){const s=AC.createOscillator(),e=AC.createGain();s.frequency.value=f*m;e.gain.setValueAtTime(0,at);e.gain.linearRampToValueAtTime(v,at+.006);e.gain.exponentialRampToValueAtTime(.0008,at+d);s.connect(e).connect(out);s.start(at);s.stop(at+d+.05)}at+=n[i+1]*b}
 tm=setTimeout(()=>{playing=false;$('#mu').setAttribute('aria-pressed',false)},(at-AC.currentTime+1)*1000)}
$('#mu').onclick=()=>music(!playing);
// ---------- the card ----------
function fill(c){$('#ch').textContent=head(c.n||'…');$('#cm').textContent=c.m;$('#cf').textContent=c.f;$('#card').classList.toggle('long',c.m.length>100)}
function lit(on){document.querySelectorAll('.cn').forEach(x=>x.classList.toggle('out',!on))}
$('#card').onclick=e=>{if(e.target.closest('button,a')||!$('#card').classList.contains('open'))return;const r=$('#card').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,k=e.target.closest('.cn');
 if(k){if(!k.classList.contains('out')){k.classList.add('out');if(!document.querySelector('.cn:not(.out)')){for(let i=0;i<6;i++)setTimeout(()=>burst(rnd(.15,.85)*W,rnd(.35,.6)*H,1.5),i*170);setTimeout(()=>lit(true),6000)}}return}burst(x,y)};
function open(sound){$('#card').classList.add('open');$('#env').hidden=true;size();born=last=performance.now();if(!calm)auto=born+500;else if(o!=='ny')burst(W/2,H*.3);go();if(sound)music(true);setTimeout(()=>$('#ch').focus({preventScroll:true}),50)}
function shut(c){auto=0;P=[];$('#card').classList.remove('open');$('#env').hidden=false;$('#en').textContent=c.n;lit(true)}
$('#env').onclick=()=>open(true);
function view(){const c=dec(location.hash.slice(1));document.body.className=c?'got':'mk';if(c){C={n:c[0],m:c[1],f:c[2]};fill(C);shut(C);scrollTo(0,0)}else{form();open(false);auto=0}size();go()}
// ---------- making one ----------
const link=()=>URL0+'#'+enc([C.n,C.m,C.f]);
function form(){const F=$('#f');F.n.value=C.n;F.m.value=C.m;F.f.value=C.f;fill(C)}
const read=()=>{const F=$('#f');C={n:clean(F.n.value,24).trim(),m:clean(F.m.value,180).trim(),f:clean(F.f.value,32).trim()};fill(C);$('#ms').textContent=''};
const ready=()=>{read();if(C.n)return true;$('#ms').textContent=X.need;$('#f').n.focus();return false};
if($('#f')){$('#f').oninput=read;$('#f').addEventListener('change',e=>{const x=e.target;if(x.maxLength>0)x.value=clean(x.value,x.maxLength).trim()});$('#f').onsubmit=e=>e.preventDefault();document.querySelectorAll('.ws button').forEach(b=>b.onclick=()=>{$('#f').m.value=b.textContent;read();document.querySelectorAll('.ws button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 const say=()=>X.say.replace('{n}',()=>C.n)+' '+link();
 $('#wa').onclick=e=>{if(!ready())return e.preventDefault();$('#wa').href='https://wa.me/?text='+encodeURIComponent(say())};
 $('#cp').onclick=async()=>{if(!ready())return;try{await navigator.clipboard.writeText(link());$('#ms').textContent=X.cpd}catch(e){$('#ms').textContent=link()}};
 if(navigator.share){$('#ot').hidden=false;$('#ot').onclick=()=>{if(ready())navigator.share({text:say()}).catch(()=>{})}}
 $('#se').onclick=()=>{if(!ready())return;document.body.className='got try';shut(C);scrollTo(0,0)};$('#bk').onclick=()=>{music(false);document.body.className='mk';open(false);auto=0;form()};
 $('#pi').onclick=async()=>{if(!ready())return;const b=await photo(),f=new File([b],'card.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})&&/Android|iPhone|iPad/.test(navigator.userAgent)){try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.append(a);a.click();a.remove()}}
$('#mine').onclick=()=>{music(false);C={n:'',m:X.w[0],f:''};history.pushState(null,'',location.pathname);view();$('#f').n.focus()};
// the same card as a picture, 1080 x 1440
async function photo(){await document.fonts.ready;await Promise.all([document.fonts.load('80px Berk'),document.fonts.load('700 40px Karla')]);const k=document.createElement('canvas');k.width=1080;k.height=1440;const c=k.getContext('2d'),G=c.createLinearGradient(0,0,0,1440);G.addColorStop(0,D.sky[0]);G.addColorStop(1,D.sky[1]);c.fillStyle=G;c.fillRect(0,0,1080,1440);
 let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<(o==='ny'?70:34);i++){c.fillStyle=o==='ny'?'#fff':COL[i%COL.length];c.globalAlpha=o==='ny'?.6:.75;const X0=r(),Y0=r();c.beginPath();c.arc(o==='ny'?X0*1080:X0<.5?X0*190:1080-(1-X0)*190,Y0*760,o==='ny'?1.5+r()*2:4+r()*7,0,7);c.fill()}c.globalAlpha=1;
 if(o==='ny')[[170,170,120],[900,230,150],[560,90,80]].forEach(([x,y,z],j)=>{for(let i=0;i<28;i++){const a=i/28*6.283,q=i%2?1:.62;c.strokeStyle=COL[(j+i%2)%5];c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x+Math.cos(a)*z*q*.7,y+Math.sin(a)*z*q*.7);c.lineTo(x+Math.cos(a)*z*q,y+Math.sin(a)*z*q);c.stroke()}});
 const im=new Image();await new Promise((a,b)=>{im.onload=a;im.onerror=b;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent($('#sc').innerHTML.trim())});c.drawImage(im,0,630,1080,810);
 const wrap=(t,f,w)=>{c.font=f;const L=[''];for(const x of t.split(' ')){const q=(L[L.length-1]+' '+x).trim();if(c.measureText(q).width>w&&L[L.length-1])L.push(x);else L[L.length-1]=q}return L};
 let z=112,L=wrap(head(C.n),z+'px Berk',920);while(z>50&&(L.length>2&&z>76||L.length>3||L.some(x=>c.measureText(x).width>940))){z-=6;L=wrap(head(C.n),z+'px Berk',920)}const M=wrap(C.m,'700 42px Karla',860);const hh=L.length*z*1.08+M.length*56+40+(C.f?64:0);let y=Math.max(140,Math.min(280,(690-hh)/2+z));c.textAlign='center';c.fillStyle='#fff';c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=14;c.font=z+'px Berk';for(const x of L){c.fillText(x,540,y);y+=z*1.08}y+=8;c.font='700 42px Karla';for(const x of M){c.fillText(x,540,y);y+=56}if(C.f){c.font='56px Berk';c.fillText(C.f,540,y+34)}
 c.shadowBlur=0;c.font='700 26px Karla';c.textAlign='right';c.fillStyle=o==='ny'?'#28376F':'#fff';c.fillText(site,1050,1416);return new Promise(q=>k.toBlob(q,'image/png'))}
addEventListener('resize',size);addEventListener('hashchange',view);addEventListener('popstate',view);view();window.READY=1;
