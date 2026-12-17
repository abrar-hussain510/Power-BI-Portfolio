(()=>{
const sec=document.getElementById('projects'),grid=sec.querySelector('.skills');
const it=()=>document.documentElement.lang==='it',T=(e,i)=>it()?i:e;
const cards=[...grid.children];
const names=['🤖 AI Assistant','🚚 Logistics','🛍️ Merchandising','🧠 Agent Abrar'];
const tabs=document.createElement('div');tabs.className='px-tabs';tabs.setAttribute('role','tablist');
const panes=cards.map((c,i)=>{const p=document.createElement('div');p.className='px-pane';p.hidden=i>0;const d=document.createElement('div');d.className='px-demo';p.append(c,d);
 const b=document.createElement('button');b.type='button';b.textContent=names[i];b.setAttribute('role','tab');b.setAttribute('aria-selected',i==0);
 b.onclick=()=>{panes.forEach((x,j)=>{x.hidden=j!=i;tabs.children[j].setAttribute('aria-selected',j==i)})};tabs.append(b);return p});
grid.before(tabs);grid.replaceWith(...panes);
const D=panes.map(p=>p.lastChild);
const bars=(rows)=>{const m=Math.max(...rows.map(r=>r[1]));return rows.map(r=>`<div class="px-bar"><span>${r[0]}</span><span><i style="width:${r[1]/m*100}%"></i></span><b>${r[2]}</b></div>`).join('')};
function bot(){const Q=[
 [T('💰 Sales','💰 Vendite'),T('<b>Net sales 2026 so far: €111.6M</b><br>Same period last year: €95.3M<br>🟢 up 17.0% · Budget reached: 101.8%','<b>Vendite nette 2026 finora: €111,6M</b><br>Stesso periodo anno scorso: €95,3M<br>🟢 +17,0% · Budget raggiunto: 101,8%')+bars([['2026',111.6,'€111.6M'],['2025',95.3,'€95.3M']])],
 [T('🔎 Why is margin down?','🔎 Perché il margine è in calo?'),T('<b>Gross margin is 55.7%, the same as last year.</b><br>Discount: 3.0% (last year 3.0%)<br>Promotion sales: 6.7% (last year 6.5%)<br>Markdown sales: 1.2% (last year 1.2%)','<b>Il margine lordo è 55,7%, come l\'anno scorso.</b><br>Sconto: 3,0% (anno scorso 3,0%)<br>Vendite in promozione: 6,7% (anno scorso 6,5%)<br>Vendite in saldo: 1,2% (anno scorso 1,2%)')],
 [T('💡 What should I do?','💡 Cosa devo fare?'),T('🔴 <b>Review purchasing.</b> Open-to-buy is negative in January (-€6.0M).<br>🟢 <b>Protect what works.</b> Sales are at 101.8% of budget.<br>🟠 <b>Check the warehouse.</b> DC fill rate is 90.2%.','🔴 <b>Rivedi gli acquisti.</b> L\'open-to-buy è negativo a gennaio (-€6,0M).<br>🟢 <b>Proteggi ciò che funziona.</b> Vendite al 101,8% del budget.<br>🟠 <b>Controlla il magazzino.</b> Fill rate del CD al 90,2%.')],
 [T('🏬 Milano vs Roma','🏬 Milano vs Roma'),T('Milano: +11.7% on last year, budget 99.2%<br>Roma: +15.2% on last year, budget 102.5%','Milano: +11,7% sull\'anno scorso, budget 99,2%<br>Roma: +15,2% sull\'anno scorso, budget 102,5%')+bars([['Milano',12.2,'€12.2M'],['Roma',17.6,'€17.6M']])],
 [T('🏆 Top stores','🏆 Negozi migliori'),bars([['Via del Corso',10.8,'€10.8M'],['Milano Duomo',9.8,'€9.8M'],['Firenze',8,'€8.0M'],['Porta di Roma',3.5,'€3.5M'],['Euroma2',3.3,'€3.3M']])]];
 D[0].innerHTML=`<div class="px-chat" aria-live="polite"><div class="px-msg">👋 ${T('Hi! I am Abrar’s retail assistant. Tap a question below.','Ciao! Sono l’assistente retail di Abrar. Tocca una domanda.')}</div></div><div class="px-chips"></div><small>${T('Interactive preview with answers recorded from the real bot, on practice data.','Anteprima interattiva con risposte registrate dal bot reale, su dati di prova.')}</small>`;
 const chat=D[0].querySelector('.px-chat');
 Q.forEach(([q,a])=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>{const u=document.createElement('div');u.className='px-msg me';u.textContent=q;const r=document.createElement('div');r.className='px-msg';r.textContent='•••';chat.append(u,r);chat.scrollTop=1e6;setTimeout(()=>{r.innerHTML=a;chat.scrollTo({top:u.offsetTop-chat.offsetTop,behavior:'smooth'})},500)};D[0].querySelector('.px-chips').append(b)})}
function logi(){const base=1.42*.443;
 D[1].innerHTML=`<b>${T('What if we negotiate freight rates down?','E se negoziamo tariffe di trasporto più basse?')}</b><input type="range" min="0" max="25" value="10" aria-label="${T('Rate reduction percent','Riduzione tariffe in percentuale')}"><div>${T('Rate reduction','Riduzione tariffe')}: <b class="r"></b></div><p style="margin:18px 0 2px">${T('Estimated saving','Risparmio stimato')}</p><div class="px-big"></div><div class="b"></div><small>${T('Simplified illustration: freight is 44.3% of €1.42M logistics spend, volumes unchanged. Not a realized saving.','Esempio semplificato: il trasporto è il 44,3% di €1,42M di spesa logistica, volumi invariati. Non è un risparmio realizzato.')}</small>`;
 const s=D[1].querySelector('input'),f=()=>{const v=base*s.value/100;D[1].querySelector('.r').textContent=s.value+'%';D[1].querySelector('.px-big').textContent='€'+Math.round(v*1000).toLocaleString(it()?'it':'en')+'K';D[1].querySelector('.b').innerHTML=bars([[T('Today','Oggi'),1.42,'€1.42M'],[T('After','Dopo'),1.42-v,'€'+(1.42-v).toFixed(2)+'M']])};s.oninput=f;f()}
function merch(){const O=[[T('Keep','Mantieni'),64,T('Protect availability and replenish on time.','Proteggere la disponibilità e riassortire in tempo.')],[T('Review','Rivedi'),26,T('Check margin, stock cover and demand before the next buy.','Controllare margine, copertura e domanda prima del prossimo acquisto.')],[T('Remove','Rimuovi'),10,T('Plan an exit and free the space and cash for stronger products.','Pianificare l’uscita e liberare spazio e cassa per prodotti migliori.')]];
 D[2].innerHTML=`<b>${T('100 products. What do we do with each?','100 prodotti. Cosa facciamo con ciascuno?')}</b><div class="px-chips"></div><div class="px-big" style="margin-top:18px"></div><p></p><div>${bars(O.map(o=>[o[0],o[1],o[1]]))}</div><small>${T('Synthetic demo data.','Dati dimostrativi sintetici.')}</small>`;
 const c=D[2].querySelector('.px-chips'),show=i=>{[...c.children].forEach((x,j)=>x.classList.toggle('on',i==j));D[2].querySelector('.px-big').textContent=O[i][1]+' '+T('products','prodotti');D[2].querySelector('p').textContent=O[i][2]};
 O.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o[0];b.onclick=()=>show(i);c.append(b)});show(0)}
function agent(){const N=[T('Overview','Panoramica'),'Chat',T('Dark mode','Tema scuro'),T('Forecast','Previsioni'),T('Models','Modelli'),T('Alerts','Avvisi')];
 D[3].innerHTML=`<img class="px-shot" alt=""><div class="px-chips"></div><small>${T('Tap to explore the prototype screens.','Tocca per esplorare le schermate del prototipo.')}</small>`;
 const c=D[3].querySelector('.px-chips'),im=D[3].querySelector('img'),show=i=>{[...c.children].forEach((x,j)=>x.classList.toggle('on',i==j));im.src=`08-Agent-Abrar-AI/Screenshots/0${i+1}.png`;im.alt=N[i]};
 N.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>show(i);c.append(b)});show(0)}
const all=()=>{bot();logi();merch();agent()};all();
let last=it();new MutationObserver(()=>{if(it()!==last){last=it();all()}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
