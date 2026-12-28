/* EN/IT translation, day/night, lite mode controls */
(function(){
 const IT={
 "Hire me":"Contattami","Supply chain · Inventory · Demand planning · AI automation":"Supply chain · Scorte · Pianificazione della domanda · Automazione AI",
 "I turn stock, sales and logistics into":"Trasformo scorte, vendite e logistica in","decisions":"decisioni",
 "12+ years in retail and warehouse operations, now building Power BI, SQL, Python and AI tools. Take the 2-minute tour: six chapters, three live planning labs and twelve projects.":"Oltre 12 anni nel retail e nelle operazioni di magazzino, ora creo strumenti con Power BI, SQL, Python e AI. Fai il tour di 2 minuti: sei capitoli, tre laboratori di pianificazione e dodici progetti.",
 "Start the tour ↓":"Inizia il tour ↓","▶ Auto-play tour (2 min)":"▶ Tour automatico (2 min)","⏸ Stop tour":"⏸ Ferma il tour","Explore the 3D warehouse":"Esplora il magazzino 3D",
 "Demand planning":"Pianificazione della domanda","Warehouse":"Magazzino","n8n · AI agents":"n8n · agenti AI",
 "LIVE · PRACTICE DATA":"DATI DI PROVA","Insight · Operations snapshot":"Insight · Quadro operativo","Accuracy":"Accuratezza","Inventory accuracy 95% · OTIF 91.5%":"Accuratezza inventariale 95% · OTIF 91,5%",
 "Impact":"Impatto","Stock-outs −18% while sales grew 41%; shrinkage −50%; damages −90%.":"Stockout −18% con vendite +41%; cali inventariali −50%; danni −90%.",
 "Strategy":"Strategia","Forecast, replenish, slot, consolidate, automate: one connected flow.":"Prevedere, rifornire, collocare, consolidare, automatizzare: un unico flusso connesso.",
 "Suggestion":"Suggerimento","Scroll down: the truck follows you through every stage.":"Scorri in basso: il camion ti accompagna in ogni fase.",
 "shrinkage reduced":"cali inventariali ridotti","damages reduced":"danni ridotti","less reporting time":"meno tempo per i report","fewer stock-outs":"meno stockout","stores supported":"negozi supportati",
 "Sales & merchandising":"Vendite e merchandising","Know what sells, where and why.":"Sapere cosa vende, dove e perché.",
 "Every plan starts at the till. I read sell-through, margin and assortment so stock follows demand instead of habit.":"Ogni piano parte dalla cassa. Leggo sell-through, margine e assortimento perché le scorte seguano la domanda e non l'abitudine.",
 "Sales and assortment dashboards in Power BI":"Dashboard vendite e assortimento in Power BI","Sell-through, GMROI and stock cover by category":"Sell-through, GMROI e copertura scorte per categoria","Merchandise and assortment planning":"Pianificazione merce e assortimento",
 "Insight · Sales & merchandising":"Insight · Vendite e merchandising","Weekly sell-through, margin and assortment visibility across 40+ stores.":"Visibilità settimanale su sell-through, margine e assortimento in oltre 40 negozi.",
 "Rank categories by sell-through and GMROI; trim the long tail; keep A-items always on shelf.":"Classificare le categorie per sell-through e GMROI; ridurre la coda lunga; tenere sempre a scaffale gli articoli A.",
 "Protect availability of best sellers before every promotion.":"Proteggere la disponibilità dei best seller prima di ogni promozione.",
 "Merchandising case":"Caso merchandising","E-commerce case":"Caso e-commerce",
 "Demand planning & forecasting":"Pianificazione e previsione della domanda","Empty shelves are a forecasting problem.":"Gli scaffali vuoti sono un problema di previsione.",
 "Seasonality, trend and promotions get modelled, then checked against forecast accuracy (MAPE) every cycle.":"Stagionalità, trend e promozioni vengono modellati, poi verificati con l'accuratezza della previsione (MAPE) a ogni ciclo.",
 "Python / SARIMAX forecasting and MAPE tracking":"Previsioni Python / SARIMAX e monitoraggio MAPE","Replenishment rules, safety stock and reorder points":"Regole di riordino, scorta di sicurezza e punti di riordino","Root-cause analysis on stock-outs":"Analisi delle cause radice degli stockout",
 "Insight · Demand planning":"Insight · Pianificazione della domanda","Stock-outs −18% in a year while sales grew 41%.":"Stockout −18% in un anno con vendite +41%.",
 "Seasonal forecast per category, MAPE tracked every cycle, exceptions reviewed weekly.":"Previsione stagionale per categoria, MAPE monitorato a ogni ciclo, eccezioni riviste ogni settimana.",
 "Pick the method per category: seasonal naive when seasonality is strong, smoothing when it is not.":"Scegliere il metodo per categoria: seasonal naive se la stagionalità è forte, smorzamento se non lo è.",
 "Stock-outs fell 18% in a year while sales grew 41%":"Gli stockout sono calati del 18% in un anno con vendite in crescita del 41%","Try the forecast lab ↓":"Prova il laboratorio previsioni ↓",
 "Inventory control":"Controllo scorte","Right stock, right place, right cost.":"Scorta giusta, posto giusto, costo giusto.",
 "Accuracy, turnover and days of cover are tracked together, because cutting stock without watching service just moves the problem.":"Accuratezza, rotazione e giorni di copertura si seguono insieme, perché tagliare le scorte senza guardare il servizio sposta solo il problema.",
 "ABC analysis, slow-moving and obsolete stock review":"Analisi ABC, revisione di scorte a lenta rotazione e obsolete","Cycle counts and physical inventories, stock valuation":"Conteggi ciclici e inventari fisici, valorizzazione delle scorte","Inventory turnover, DIO and accuracy KPIs":"KPI di rotazione, DIO e accuratezza",
 "Insight · Inventory control":"Insight · Controllo scorte","Shrinkage −50% and damages −90%.":"Cali inventariali −50% e danni −90%.",
 "ABC-based cycle counts, safety stock and reorder points, review of slow and obsolete stock.":"Conteggi ciclici basati su ABC, scorta di sicurezza e punti di riordino, revisione di scorte lente e obsolete.",
 "Count A-items monthly, B quarterly, C twice a year, and fix root causes, not just counts.":"Contare gli articoli A ogni mese, B ogni trimestre, C due volte l'anno, e risolvere le cause, non solo i conteggi.",
 "Shrinkage −50% · damages −90%":"Cali inventariali −50% · danni −90%","Live KPI dashboard":"Dashboard KPI interattiva","Replenishment simulator":"Simulatore di riordino",
 "Power BI report. Tap to open the interactive web version (practice data).":"Report Power BI. Tocca per aprire la versione web interattiva (dati di prova).",
 "Warehouse operations":"Operazioni di magazzino","Flow beats floor space.":"Il flusso conta più dello spazio.",
 "Receiving, put-away, picking, packing and dispatch designed around travel distance, dock time and location accuracy.":"Ricevimento, stoccaggio, picking, imballaggio e spedizione pensati attorno a distanze percorse, tempi di banchina e precisione delle ubicazioni.",
 "Receiving, put-away and location control":"Ricevimento, stoccaggio e controllo ubicazioni","Picking, packing and dispatch paperwork":"Picking, imballaggio e documenti di spedizione","Consolidation and dock scheduling logic":"Logica di consolidamento e programmazione banchine",
 "Insight · Warehouse flow":"Insight · Flusso di magazzino","Simulated slotting cut average pick travel by about 37%.":"Lo slotting simulato ha ridotto di circa il 37% il percorso medio di picking.",
 "Fast movers near the dock at waist height; consolidation to cut handling touches.":"Articoli veloci vicino alla banchina ad altezza vita; consolidamento per ridurre le movimentazioni.",
 "Re-slot every quarter as demand mix changes; track travel per pick as a KPI.":"Rivedere lo slotting ogni trimestre al cambiare del mix di domanda; seguire il percorso per prelievo come KPI.",
 "Consolidation simulator":"Simulatore di consolidamento","3D slotting explorer":"Esplora slotting 3D",
 "Transport & logistics":"Trasporti e logistica","Every euro of freight has a story.":"Ogni euro di trasporto ha una storia.",
 "Carrier cost, expedited freight, OTIF and returns analysed so negotiations and routing are based on numbers.":"Costi dei corrieri, spedizioni urgenti, OTIF e resi analizzati perché trattative e instradamento si basino sui numeri.",
 "Freight optimisation and carrier negotiation analytics":"Ottimizzazione dei trasporti e analisi per la trattativa con i corrieri","OTIF, lead time and cycle-time monitoring":"Monitoraggio di OTIF, lead time e tempo di ciclo","Reverse logistics: returns by reason and category":"Logistica inversa: resi per motivo e categoria",
 "Insight · Transport & logistics":"Insight · Trasporti e logistica","Cost, OTIF and lead time visible by carrier, month and lane.":"Costo, OTIF e lead time visibili per corriere, mese e tratta.",
 "Benchmark carriers, consolidate shipments, watch expedited freight share.":"Confrontare i corrieri, consolidare le spedizioni, controllare la quota di spedizioni urgenti.",
 "Cap expedited freight at a set % of spend and negotiate with the fact base.":"Limitare le spedizioni urgenti a una % della spesa e negoziare con una base di dati.",
 "Freight optimisation":"Ottimizzazione trasporti","Carrier negotiation":"Trattativa con i corrieri","Logistics Overview, Power BI.":"Panoramica logistica, Power BI.",
 "AI & automation":"AI e automazione","Let the routine work run itself.":"Lascia che il lavoro di routine si faccia da solo.",
 "I build assistants and automations on top of the same data: ask a question in plain language, get the KPI, the chart and the next action.":"Creo assistenti e automazioni sugli stessi dati: fai una domanda in linguaggio naturale e ottieni KPI, grafico e prossima azione.",
 "Retail AI Assistant on a SQL data warehouse":"Assistente AI retail su un data warehouse SQL","Agent Abrar: an AI agent for planning questions":"Agent Abrar: un agente AI per le domande di pianificazione","n8n workflows and local models (Ollama)":"Workflow n8n e modelli locali (Ollama)",
 "Insight · AI & automation":"Insight · AI e automazione","Reporting time cut by about 40%.":"Tempo di reporting ridotto di circa il 40%.",
 "Put KPIs behind a plain-language assistant on the SQL warehouse; automate routine alerts.":"Mettere i KPI dietro un assistente in linguaggio naturale sul warehouse SQL; automatizzare gli avvisi di routine.",
 "Next step: schedule a daily KPI digest and stock-out alerts with n8n.":"Prossimo passo: pianificare un riepilogo KPI giornaliero e avvisi di stockout con n8n.",
 "Retail AI Assistant":"Assistente AI retail","Agent Abrar":"Agent Abrar","Retail AI Assistant demo.":"Demo dell'assistente AI retail.",
 "Live planning labs":"Laboratori di pianificazione","Don't take my word for it. Play with the maths.":"Non fidarti sulla parola. Gioca con i numeri.",
 "Three small tools I use in real planning work. All data here is simulated.":"Tre piccoli strumenti che uso nel lavoro di pianificazione. Tutti i dati qui sono simulati.",
 "1 · Safety stock & reorder point":"1 · Scorta di sicurezza e punto di riordino","Change demand, variability, lead time and service level.":"Modifica domanda, variabilità, lead time e livello di servizio.",
 "Average daily demand":"Domanda media giornaliera","Demand std. deviation (daily)":"Deviazione standard domanda (giorno)","Lead time (days)":"Lead time (giorni)","Service level":"Livello di servizio",
 "Safety stock":"Scorta di sicurezza","Reorder point":"Punto di riordino","z-score":"punteggio z",
 "SS = z × σ × √L · ROP = demand × L + SS. The chart shows stock draining and being reordered at the ROP.":"SS = z × σ × √L · ROP = domanda × L + SS. Il grafico mostra la scorta che cala e viene riordinata al ROP.",
 "2 · Forecast lab":"2 · Laboratorio previsioni","Three methods on a seasonal demand series, scored by MAPE on the last 12 months.":"Tre metodi su una serie di domanda stagionale, valutati con il MAPE sugli ultimi 12 mesi.",
 "Method":"Metodo","Moving average":"Media mobile","Exponential smoothing":"Smorzamento esponenziale","Seasonal naive":"Seasonal naive","Window (months)":"Finestra (mesi)","Alpha ×10":"Alfa ×10","MAPE (last 12 months)":"MAPE (ultimi 12 mesi)",
 "White: actual · orange: forecast. Try seasonal naive: it wins when seasonality is strong.":"Bianco: reale · arancione: previsione. Prova seasonal naive: vince quando la stagionalità è forte.",
 "3 · ABC / Pareto":"3 · ABC / Pareto","Which SKUs deserve the attention? Move the thresholds.":"Quali SKU meritano attenzione? Sposta le soglie.","Class A up to":"Classe A fino a","Class B up to":"Classe B fino a","A SKUs":"SKU A","B SKUs":"SKU B","C SKUs":"SKU C",
 "60 simulated SKUs ranked by revenue. Cumulative revenue line in white.":"60 SKU simulati ordinati per ricavo. Linea bianca: ricavo cumulato.",
 "Project wall":"Vetrina progetti","Everything I've built.":"Tutto quello che ho creato.","Practice or illustrative data. Simulated savings are not realised financial results.":"Dati di prova o illustrativi. I risparmi simulati non sono risultati finanziari realizzati.",
 "New · Interactive":"Novità · Interattivo","Supply Chain Live Dashboard":"Dashboard Supply Chain interattiva","Click-to-filter KPI report with EN/IT toggle. No Power BI licence needed.":"Report KPI con filtri a clic e selettore EN/IT. Non serve la licenza Power BI.",
 "Open →":"Apri →","New · 3D · Warehouse":"Novità · 3D · Magazzino","3D Slotting Explorer":"Esploratore slotting 3D","Rotate a 216-bay warehouse and see how slotting cuts pick travel.":"Ruota un magazzino da 216 ubicazioni e vedi come lo slotting riduce il percorso di picking.",
 "New · Inventory":"Novità · Scorte","Replenishment Simulator":"Simulatore di riordino","Test reorder point, periodic review and min/max on 3 simulated years of demand.":"Confronta punto di riordino, revisione periodica e min/max su 3 anni simulati di domanda.",
 "AI":"AI","Ask the data warehouse questions in plain language.":"Fai domande al data warehouse in linguaggio naturale.","Case study →":"Caso studio →","An AI agent for inventory and planning questions.":"Un agente AI per domande su scorte e pianificazione.",
 "Logistics":"Logistica","Logistics Intelligence":"Logistics Intelligence","Shipments, cost and service in one view.":"Spedizioni, costi e servizio in un'unica vista.",
 "Freight Optimisation":"Ottimizzazione trasporti","Where freight spend leaks and how to fix it.":"Dove si disperde la spesa di trasporto e come rimediare.","Consolidation Simulator":"Simulatore di consolidamento","Shipment consolidation scenarios with savings.":"Scenari di consolidamento spedizioni con risparmi.",
 "Procurement":"Acquisti","Carrier Negotiation":"Trattativa con i corrieri","Fact base for carrier rate talks.":"Base di dati per le trattative sulle tariffe dei corrieri.",
 "Sales":"Vendite","Merchandising Analytics":"Analisi merchandising","Assortment plan, merchandise planning, sales analysis.":"Piano assortimento, pianificazione merce, analisi vendite.","E-commerce Analytics":"Analisi e-commerce","Retail sales analytics in Power BI.":"Analisi vendite retail in Power BI.",
 "Let's talk":"Parliamone","Looking for an inventory, planning or supply chain analyst?":"Cerchi un analista di scorte, pianificazione o supply chain?",
 "Available immediately. Remote, hybrid or on-site across Europe, and open to relocation for the right opportunity. English and Italian (A2, improving).":"Disponibile subito. Da remoto, ibrido o in sede in Europa, e disponibile al trasferimento per la giusta opportunità. Inglese e italiano (A2, in miglioramento).",
 "Email me":"Scrivimi","Download CV":"Scarica il CV","Classic version":"Versione classica",
 "· © Abrar Hussain · Built with HTML, Three.js and GSAP (open source). All project data is practice data.":"· © Abrar Hussain · Realizzato con HTML, Three.js e GSAP (open source). Tutti i dati dei progetti sono dati di prova.",
 "Next:":"Avanti:","🎉 Tour complete! You've seen it all.":"🎉 Tour completato! Hai visto tutto.","Let's talk →":"Parliamone →",
 "Open the merchandising case":"Apri il caso merchandising","Open the forecast lab":"Apri il laboratorio previsioni","Open the live dashboard":"Apri la dashboard interattiva","Open the 3D slotting explorer":"Apri lo slotting 3D","Open the freight case":"Apri il caso trasporti","Open the AI assistant":"Apri l'assistente AI","Get in touch":"Contattami",
 "Next stop":"Prossima tappa","Retail store":"Negozio","Forecast tower":"Torre previsioni","Dock & flow":"Banchina e flussi","Container yard":"Piazzale container","Automation hub":"Hub automazione","Delivered":"Consegnato",
 "30-second summary":"Riepilogo in 30 secondi","Inventory, demand planning and supply chain analyst. 12+ years in retail and warehouse operations.":"Analista di scorte, pianificazione della domanda e supply chain. Oltre 12 anni nel retail e nelle operazioni di magazzino.",
 "stock-outs":"stockout","shrinkage":"cali inventariali","damages":"danni","reporting time":"tempo di reporting","Advanced Excel":"Excel avanzato","Inventory control":"Controllo scorte",
 "Live KPI dashboard →":"Dashboard KPI interattiva →","Replenishment simulator →":"Simulatore di riordino →","Cost-to-serve calculator →":"Calcolatore costo di servizio →",
 "Available immediately · Remote, hybrid or on-site across Europe · Open to relocation for the right opportunity · English and Italian (A2)":"Disponibile subito · Da remoto, ibrido o in sede in Europa · Disponibile al trasferimento per la giusta opportunità · Inglese e italiano (A2)",
 "⚡ Short on time? Tap for the 30-second view":"⚡ Poco tempo? Tocca per la vista in 30 secondi",
 "New · Sales & Logistics":"Novità · Vendite e logistica","Cost-to-Serve Calculator":"Calcolatore costo di servizio","Which stores or customers really make money after picking, transport and returns?":"Quali negozi o clienti guadagnano davvero dopo picking, trasporto e resi?",
 "Tour complete":"Tour completato", /* section names */ "Start":"Inizio","Network":"Rete","Demand":"Domanda","Inventory":"Scorte","AI":"AI","Labs":"Laboratori","Projects":"Progetti","Contact":"Contatti"};
 const NAMES={en:{ch1:["Retail store","SALES"],ch2:["Forecast tower","DEMAND PLANNING"],ch3:["Warehouse","INVENTORY"],ch4:["Dock & flow","WAREHOUSE"],ch5:["Container yard","LOGISTICS"],ch6:["Automation hub","AI & AUTOMATION"],end:["Delivered","CUSTOMER"]},
  it:{ch1:["Negozio","VENDITE"],ch2:["Torre previsioni","PIANIFICAZIONE DOMANDA"],ch3:["Magazzino","SCORTE"],ch4:["Banchina e flussi","MAGAZZINO"],ch5:["Piazzale container","LOGISTICA"],ch6:["Hub automazione","AI E AUTOMAZIONE"],end:["Consegnato","CLIENTE"]}};
 let lang="en";const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 window.tr=en=>lang==="it"&&IT[en]||en;window.LANG=()=>lang;
 function walk(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const out=[];while(n=w.nextNode()){if(n.parentElement.closest("script,style,#tools"))continue;out.push(n)}return out}
 function apply(){document.documentElement.lang=lang;
  walk().forEach(n=>{const raw=n.textContent;const key=(n.__en!==undefined?n.__en:raw).trim();if(!key)return;
   if(n.__en===undefined&&!IT[key])return;if(n.__en===undefined)n.__en=raw.trim();
   const lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0];const t=lang==="it"&&IT[n.__en]?IT[n.__en]:n.__en;if(n.textContent.trim()!==t)n.textContent=lead+t+trail});
  $("tLang").textContent=lang==="it"?"IT":"EN";$("fEN").classList.toggle("on",lang==="en");$("fIT").classList.toggle("on",lang==="it");
  if(window.World)World.setLang(NAMES[lang]);
  window.dispatchEvent(new Event("langchange"))}
 const $=id=>document.getElementById(id);
 function setLang(l){lang=l;ls("lang",l);apply()}
 $("tLang").onclick=()=>setLang(lang==="it"?"en":"it");$("fEN").onclick=()=>setLang("en");$("fIT").onclick=()=>setLang("it");
 let day=false,lite=false;
 function setDay(b){day=b;document.documentElement.classList.toggle("day",b);$("tDay").textContent=b?"☀":"☾";if(window.World)World.setDay(b)}
 function setLite(b){lite=b;document.documentElement.classList.toggle("lite",b);$("tLite").classList.toggle("on",b);if(window.World)World.setLite(b);ls("lite",b?"1":"0")}
 $("tDay").onclick=()=>setDay(!day);$("tLite").onclick=()=>setLite(!lite);
 const weak=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=2;
 const saved=ls("lite");
 window.addEventListener("load",()=>{setTimeout(()=>{
  setLite(saved===null?weak:saved==="1");
  const sl=ls("lang");setLang(sl||((navigator.language||"").toLowerCase().startsWith("it")?"it":"en"))},400)});
 // keep dynamic text translated
 new MutationObserver(()=>{if(lang==="it"){clearTimeout(window.__mo);window.__mo=setTimeout(apply,50)}}).observe(document.getElementById("done"),{childList:true,subtree:true,characterData:true});
})();
