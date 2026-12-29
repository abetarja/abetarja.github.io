// The card that fits the date comes first. [from, to] as month*100+day. Nobody has to change this during the year
(()=>{const l=document.documentElement.lang,d=new Date(),t=(d.getMonth()+1)*100+d.getDate(),may=[[415,l==='fr'?610:516]],W={ny:[[1201,1231],[101,110]],lo:[[201,214]],mo:l==='sq'?[[215,308]]:l==='en'?[[225,314],...may]:may};
const now=o=>(W[o]||[]).some(([a,b])=>t>=a&&t<=b),R={bd:1,mi:2,lo:3,mo:4,ny:5};
document.querySelectorAll('.oc').forEach(u=>[...u.children].sort((a,b)=>{const r=x=>now(x.dataset.o)?0:R[x.dataset.o];return r(a)-r(b)}).forEach(x=>u.append(x)));
const m=document.querySelector('meta[name="card-year"]');if(m){const Y=m.content,y=String(d.getFullYear()+(d.getMonth()>5?1:0));if(y!==Y){document.title=document.title.split(Y).join(y);document.querySelectorAll('.mkr h1,.mkr>p').forEach(e=>e.textContent=e.textContent.split(Y).join(y))}}})();
