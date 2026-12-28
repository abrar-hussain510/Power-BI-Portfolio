/* EN/IT toggle for the standalone demo pages (practice data). Shares the "lang" key with the homepage. */
(function(){
 var IT={
 "← Back to portfolio":"← Torna al portfolio",
 "Where you store a SKU decides how far people walk. Drag to rotate · scroll to zoom · hover a bay.":"Dove metti un articolo decide quanto cammina il personale. Trascina per ruotare · scorri per zoomare · passa sopra una cella.",
 "Practice data: 216 simulated SKUs with a realistic Pareto pick profile. Not from a real warehouse.":"Dati di prova: 216 SKU simulati con un profilo di prelievo Pareto realistico. Non provengono da un magazzino reale.",
 "Dock is at the front (orange strip)":"Le baie di carico sono davanti (striscia arancione)",
 "Slotting layout":"Layout di allocazione",
 "Current (random)":"Attuale (casuale)","Optimised":"Ottimizzato",
 "Colour by":"Colora per","Pick heat":"Intensità di prelievo","ABC class":"Classe ABC",
 "few picks":"pochi prelievi","many picks":"molti prelievi",
 "A 80% of picks":"A 80% dei prelievi","B 15%":"B 15%","C 5%":"C 5%",
 "Result":"Risultato","Avg. pick travel (m)":"Percorso medio per prelievo (m)",
 "Daily walking, 400 picks (km)":"Camminata giornaliera, 400 prelievi (km)",
 "A-class SKUs in golden zone":"SKU classe A in zona aurea","Saving vs current layout":"Risparmio rispetto al layout attuale",
 "Rule: fastest movers go to the bays closest to the dock, at waist-to-shoulder height (level 2).":"Regola: gli articoli a più alta rotazione vanno nelle baie più vicine al carico, all'altezza vita-spalle (livello 2).",
 "Replenishment Policy Simulator":"Simulatore di politiche di riordino",
 "Three ordering policies tested on 3 simulated years of daily demand. Which one protects service at the lowest cost?":"Tre politiche di riordino testate su 3 anni simulati di domanda giornaliera. Quale protegge il servizio al costo più basso?",
 "Practice data: simulated daily demand with a weekly pattern and occasional promotions; supplier lead times sometimes slip. Costs are illustrative.":"Dati di prova: domanda giornaliera simulata con andamento settimanale e promozioni occasionali; i lead time dei fornitori a volte slittano. I costi sono illustrativi.",
 "Inputs":"Parametri","Avg daily demand":"Domanda media giornaliera","Demand variability (CV)":"Variabilità della domanda (CV)",
 "Lead time (days)":"Lead time (giorni)","Unit cost (€)":"Costo unitario (€)","Holding cost (% / year)":"Costo di giacenza (% / anno)",
 "Cost per stock-out unit (€)":"Costo per unità non servita (€)","Order cost (€)":"Costo d'ordine (€)","Re-run simulation":"Rilancia la simulazione",
 "Policies:":"Politiche:","reorder point + EOQ,":"punto di riordino + EOQ,","weekly review order-up-to,":"revisione settimanale con livello massimo,",
 "rule of thumb tuned to the lead time (min = lead time + 3 days of demand, max = min + 14 days).":"regola empirica adattata al lead time (min = lead time + 3 giorni di domanda, max = min + 14 giorni).",
 "Results (average of 3 simulated years)":"Risultati (media di 3 anni simulati)","Policy":"Politica","Fill rate":"Livello di servizio",
 "Avg stock (units)":"Scorta media (unità)","Orders / yr":"Ordini / anno","Total cost / yr":"Costo totale / anno",
 "One simulated year":"Un anno simulato",
 "White: on-hand stock. Orange ticks: orders placed. Dips to zero are stock-outs.":"Bianco: scorta a magazzino. Segni arancioni: ordini emessi. I cali a zero sono rotture di stock.",
 "(s,Q) reorder point":"(s,Q) punto di riordino","(R,S) weekly review":"(R,S) revisione settimanale","Min / Max rule":"Regola Min / Max",
 "Cost-to-Serve Calculator":"Calcolatore del costo di servizio",
 "Sales are not profit. See what each store or customer really earns after picking, transport, returns and admin.":"Le vendite non sono profitto. Scopri quanto guadagna davvero ogni negozio o cliente dopo picking, trasporto, resi e amministrazione.",
 "Practice data: 12 simulated customers. Costs and margins are illustrative, not from a real company.":"Dati di prova: 12 clienti simulati. Costi e margini sono illustrativi, non di un'azienda reale.",
 "Cost assumptions":"Ipotesi di costo","Pick & pack cost per order line (€)":"Costo picking e imballo per riga d'ordine (€)",
 "Transport cost per km (€)":"Costo di trasporto per km (€)","Deliveries per trip (drops)":"Consegne per viaggio (tappe)",
 "Admin cost per order (€)":"Costo amministrativo per ordine (€)","Return handling (% of returned value)":"Gestione resi (% del valore reso)",
 "Minimum order value to apply (€)":"Valore minimo d'ordine da applicare (€)",
 "Min order value: orders below it are rounded up to it, as if small orders were consolidated or charged. Watch the red customers turn green.":"Ordine minimo: gli ordini inferiori vengono portati a quel valore, come se fossero consolidati o addebitati. Guarda i clienti rossi diventare verdi.",
 "Result (per year)":"Risultato (all'anno)","Net profit":"Utile netto","Loss-making customers":"Clienti in perdita","Profit leaked by them":"Utile perso a causa loro",
 "Insight":"Analisi","Suggestion":"Suggerimento","Customer":"Cliente","Orders/yr":"Ordini/anno","Avg order":"Ordine medio","km":"km",
 "Cost/order":"Costo/ordine","Net margin":"Margine netto","Break-even order":"Ordine di pareggio",
 "Every customer is profitable under these assumptions. ":"Con queste ipotesi tutti i clienti sono redditizi. ",
 "Lower the minimum order to see which customers become profitable only through consolidation, or raise transport cost to stress-test.":"Abbassa l'ordine minimo per vedere quali clienti diventano redditizi solo con il consolidamento, oppure alza il costo di trasporto per stressare il modello."
 };
 var RULES=[
  [/^Lowest total cost: (.+), about (€[\d,.]+) a year cheaper than (.+) with ([\d.]+)% fill rate\.$/,function(m){return "Costo totale più basso: "+P(m[1])+", circa "+m[2]+" l'anno in meno di "+P(m[3])+" con livello di servizio del "+m[4]+"%."}],
  [/^(\d+) of (\d+) customers lose money\. The worst is $/,function(m){return m[1]+" clienti su "+m[2]+" sono in perdita. Il peggiore è "}],
  [/^ \((.+) a year\): a (\d+) km trip for a (.+) order\. $/,function(m){return " ("+m[1]+" all'anno): un viaggio di "+m[2]+" km per un ordine da "+m[3]+". "}],
  [/^Set a minimum order near (.+), move far customers to a consolidated weekly delivery, or add a delivery fee\.$/,function(m){return "Imposta un ordine minimo intorno a "+m[1]+", sposta i clienti lontani su una consegna settimanale consolidata oppure aggiungi un costo di consegna."}],
  [/^(\d+) picks\/day$/,function(m){return m[1]+" prelievi/giorno"}],
  [/^ · class ([ABC])$/,function(m){return " · classe "+m[1]}],
  [/^Row (\d+), bay (\d+), level (\d+)$/,function(m){return "Fila "+m[1]+", baia "+m[2]+", livello "+m[3]}],
  [/^([\d.]+) m from dock$/,function(m){return m[1]+" m dal carico"}],
  [/^(Store \w+)$/,function(m){return m[1].replace("Store","Negozio")}]
 ];
 function P(s){return IT[s]||s}
 var lang="en";try{lang=localStorage.getItem("lang")||((navigator.language||"").slice(0,2)==="it"?"it":"en")}catch(e){lang=(navigator.language||"").slice(0,2)==="it"?"it":"en"}
 function tx(k){if(IT[k])return IT[k];for(var i=0;i<RULES.length;i++){var m=k.match(RULES[i][0]);if(m)return RULES[i][1](m)}return null}
 var busy=false,mo;
 function apply(){busy=true;if(mo)mo.disconnect();document.documentElement.lang=lang;
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,list=[];while(n=w.nextNode()){if(!n.parentElement.closest("script,style,#langbtn"))list.push(n)}
  list.forEach(function(n){var raw=n.textContent;if(n.__it!==undefined&&raw!==n.__it)delete n.__en;
   if(n.__en===undefined){if(!raw.trim()||(tx(raw)===null&&tx(raw.trim())===null))return;n.__en=raw}
   var src=n.__en,key=src.trim(),full=src;
   if(lang==="it"){var t=tx(src);if(t!==null)full=t;else{var t2=tx(key);if(t2!==null)full=src.match(/^\s*/)[0]+t2+src.match(/\s*$/)[0]}}
   n.__it=full;if(n.textContent!==full)n.textContent=full});
  var b=document.getElementById("langbtn");if(b)b.textContent=lang==="it"?"EN":"IT";
  busy=false;mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
 function init(){var top=document.querySelector(".top");var b=document.createElement("button");b.id="langbtn";b.type="button";
  b.setAttribute("aria-label","Switch language / Cambia lingua");
  b.style.cssText="background:rgba(255,255,255,.08);color:inherit;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:6px 14px;font:inherit;font-size:13px;cursor:pointer;margin-left:auto;margin-right:12px";
  b.onclick=function(){lang=lang==="it"?"en":"it";try{localStorage.setItem("lang",lang)}catch(e){}apply()};
  if(top){var a=top.querySelector("a");top.insertBefore(b,a)}else document.body.prepend(b);
  mo=new MutationObserver(function(){if(!busy&&lang==="it"){clearTimeout(window.__dm);window.__dm=setTimeout(apply,40)}});
  apply()}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,60)});else setTimeout(init,60);
})();
