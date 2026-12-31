"use strict";
const {uid,parse,mk,foodEntry,foodById,foodOptions}=Core;
const $=s=>document.querySelector(s), dialog=$("#dialog"), content=$("#dialog-content");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(n,d=0)=>Number(n).toLocaleString("de-DE",{maximumFractionDigits:d});
const key="heute-ernaehrung-v1";
const defaults=()=>({foods:[],meals:[],recipes:[],breakfast:[],last:"Mahlzeit"});
let state;
try{state=JSON.parse(localStorage.getItem(key))||defaults();if(!Array.isArray(state.foods)||!Array.isArray(state.meals)||!Array.isArray(state.recipes))state=defaults();}catch{state=defaults();}
if(!Array.isArray(state.breakfast))state.breakfast=[];
let storageWarning=false;
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{storageWarning=true;message("Speichern auf diesem Gerät ist nicht verfügbar. Die Einträge können beim Schließen verloren gehen.");}}
function message(s,ok=false){let f=$("#feedback");f.hidden=!s;f.textContent=s;f.classList.toggle("ok",ok);}
const sum=items=>items.reduce((a,b)=>a+Number(b.kcal),0);
function add(entries,label){let group=state.meals.at(-1);if(!group||group.name!==label){group={id:uid(),name:label,items:[]};state.meals.push(group);}
 for(let e of entries){if(e.recipeId){const r=state.recipes.find(r=>r.id===e.recipeId);if(r)r.remaining=Math.max(0,r.remaining-e.amount);}group.items.push(e);}
 state.last=label;save();render();}
function render(){
 $("#date").textContent=new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
 let count=state.meals.reduce((a,m)=>a+m.items.length,0);
 $("#total").textContent=fmt(state.meals.reduce((a,m)=>a+sum(m.items),0));
 $("#count").textContent=count?count+" "+(count===1?"Lebensmittel":"Lebensmittel")+" · "+state.meals.length+" "+(state.meals.length===1?"Mahlzeit":"Mahlzeiten"):"Noch keine Einträge";
 $("#meals").innerHTML=state.meals.length?state.meals.map(m=>'<article class="meal-card"><div class="meal-head"><strong>'+esc(m.name)+'</strong><span class="meal-kcal">'+fmt(sum(m.items))+' kcal</span></div>'+m.items.map(e=>'<div class="item-row"><div class="item-main"><strong>'+esc(e.name)+'</strong><div class="small">'+(e.amount!=null?fmt(e.amount,1)+' '+esc(e.unit):'Menge nicht angegeben')+(e.estimate?' · geschätzt':'')+'</div></div><span class="kcal">'+fmt(e.kcal)+' kcal</span><button class="edit-item" data-edit="'+esc(e.id)+'" aria-label="'+esc(e.name)+' bearbeiten">✎</button></div>').join("")+'</article>').join(""):'<div class="empty">Deine erfassten Lebensmittel erscheinen hier.</div>';
 $("#recipes").innerHTML=state.recipes.length?state.recipes.map(r=>'<article class="recipe-card"><div class="item-main"><strong>'+esc(r.name)+'</strong><div class="small">'+fmt(r.remaining,1)+' '+esc(r.unit)+' übrig · '+fmt(r.kcal/r.yield*(r.unit==="g"?100:1),1)+' kcal / '+(r.unit==="g"?"100 g":"Stück")+'</div></div><button class="mini" data-portion="'+esc(r.id)+'" '+(r.remaining<=0?"disabled":"")+'>Portion</button><button class="edit-item" data-recipe-edit="'+esc(r.id)+'" aria-label="Rezept bearbeiten">✎</button></article>').join(""):'<div class="empty">Speichere ein selbst gekochtes Gericht, um seine Portionen auch an anderen Tagen zu erfassen.</div>';
}
function show(title,html){$("#dialog-title").textContent=title;content.innerHTML=html;if(!dialog.open)dialog.showModal();}
function close(){dialog.close();}
$("#close").onclick=close;
function submitText(){
 let input=$("#speech").value.trim();if(!input){message("Bitte sprich etwas ein oder gib Lebensmittel ein.");return;}
 if(/ich koche|rezept erstellen|rezept anlegen/i.test(input)){recipeDialog(null,input.replace(/.*?(?:ich koche(?:\s+etwas)?|rezept erstellen|rezept anlegen)[,.]?/i,"").trim());return;}
 const result=parse(input,state.foods,state.recipes,state.last,state.breakfast);
 if(result.unknown.length){message("Noch nicht eindeutig: "+result.unknown.join("; ")+". Kein Eintrag gespeichert. Bitte Text ergänzen oder „Manuell“ verwenden.");return;}
 if(!result.entries.length){message("Keine Lebensmittel erkannt.");return;}
 add(result.entries,result.label);$("#speech").value="";message(result.entries.length+" "+(result.entries.length===1?"Eintrag gespeichert.":"Einträge gespeichert."),true);
}
$("#capture-form").onsubmit=e=>{e.preventDefault();submitText();};
$("#breakfast").onclick=()=>{if(!state.breakfast.length){breakfastDialog();return;}$("#speech").value="Frühstück wie immer";$("#speech").focus();};
$("#reset").onclick=()=>show("Tagesliste leeren?",'<p class="dialog-copy">Die aktuellen Mahlzeiten werden gelöscht. Deine Lebensmittel, Rezepte und verbleibenden Rezeptmengen bleiben erhalten.</p><div class="dialog-actions"><button class="secondary" id="cancel-reset">Abbrechen</button><button class="primary danger" id="confirm-reset">Tag leeren</button></div>');
$("#manual").onclick=()=>entryDialog();
$("#new-recipe").onclick=$("#recipe").onclick=()=>recipeDialog();
const labelField=(val="")=>'<label class="field"><span>Mahlzeit</span><input id="entry-group" list="meal-options" value="'+esc(val)+'" required><datalist id="meal-options"><option>Frühstück</option><option>Mittagessen</option><option>Zweites Mittagessen</option><option>Snack</option><option>Abendessen</option></datalist></label>';
function entryDialog(e=null,m=null){
 show(e?"Eintrag bearbeiten":"Lebensmittel manuell erfassen",'<form id="entry-form">'+labelField(m?.name||state.last||"Mahlzeit")+'<label class="field"><span>Lebensmittel</span><input id="entry-name" value="'+esc(e?.name||"")+'" list="food-options" required><datalist id="food-options">'+foodOptions(state.foods).map(f=>'<option value="'+esc(f.name)+'">').join("")+'</datalist></label><div class="form-grid"><label class="field"><span>Menge (optional)</span><input type="number" step="any" min="0" id="entry-amount" value="'+esc(e?.amount??"")+'"></label><label class="field"><span>Einheit</span><select id="entry-unit"><option '+(e?.unit==="g"?"selected":"")+'>g</option><option '+(e?.unit==="ml"?"selected":"")+'>ml</option><option '+(e?.unit==="Stück"?"selected":"")+'>Stück</option></select></label></div><label class="field"><span>Kalorien für diese Menge</span><input type="number" step="any" min="0" id="entry-kcal" value="'+esc(e?.kcal==null?"":Math.round(e.kcal*10)/10)+'" required></label><p class="notice">Eigene Werte werden bevorzugt; sonst werden verfügbare Standardwerte als Schätzung übernommen. Mengen und Werte sind editierbar.</p><label><input id="entry-est" type="checkbox" style="width:auto;min-height:auto" '+(e?.estimate?"checked":"")+'> Geschätzter Wert</label><p id="entry-error" class="inline-error"></p><div class="dialog-actions">'+(e?'<button type="button" class="secondary" id="delete-entry">Löschen</button>':'')+'<button type="submit" class="primary">Speichern</button></div></form>');
 const update=()=>{const f=Core.byName($("#entry-name").value,state.foods),q=Number($("#entry-amount").value),u=$("#entry-unit").value;if(f&&q>0&&u!=="Stück"){let x=foodEntry(f,q,u);$("#entry-kcal").value=Math.round(x.kcal*10)/10;$("#entry-est").checked=x.estimate;}};
 $("#entry-name").addEventListener("change",update);$("#entry-amount").addEventListener("input",()=>{if(e?.recipeId){let r=state.recipes.find(r=>r.id===e.recipeId);if(r)$("#entry-kcal").value=Math.round(Number($("#entry-amount").value)*r.kcal/r.yield*10)/10;}else update();});$("#entry-unit").addEventListener("change",update);
 $("#entry-form").onsubmit=ev=>{
   ev.preventDefault();const n=$("#entry-name").value.trim(),a=$("#entry-amount").value===""?null:Number($("#entry-amount").value),u=$("#entry-unit").value,k=Number($("#entry-kcal").value),label=$("#entry-group").value.trim();
   if(!n||!label||k<0||!Number.isFinite(k))return;
   const val=mk(n,a,u,k,$("#entry-est").checked);
   if(e?.recipeId){let r=state.recipes.find(r=>r.id===e.recipeId);if(r){if(a==null||u!==r.unit||a>r.remaining+e.amount){$("#entry-error").textContent="Bitte gültige Menge in "+r.unit+" eingeben.";return;}r.remaining=r.remaining+e.amount-a;val.recipeId=r.id;}}
   if(e){m.items=m.items.filter(i=>i.id!==e.id);if(m.name===label)m.items.push({...val,id:e.id});else{let group=state.meals.find(x=>x.name===label);if(!group){group={id:uid(),name:label,items:[]};state.meals.push(group);}group.items.push(val);}state.meals=state.meals.filter(x=>x.items.length);save();render();}else add([val],label);
   close();message("Eintrag gespeichert.",true);
 };
 if(e)$("#delete-entry").onclick=()=>{if(e.recipeId){const r=state.recipes.find(r=>r.id===e.recipeId);if(r)r.remaining=Math.min(r.yield,r.remaining+e.amount);}m.items=m.items.filter(x=>x.id!==e.id);state.meals=state.meals.filter(x=>x.items.length);save();render();close();message("Eintrag entfernt.",true);};
}
function recipeDialog(r=null,prefill=""){
 show(r?"Rezept bearbeiten":"Rezept speichern",'<form id="recipe-form"><label class="field"><span>Name des Gerichts</span><input id="recipe-name" required value="'+esc(r?.name||"")+'" placeholder="z. B. Blumenkohlsuppe"></label><label class="field"><span>Zutaten (optional, zur Berechnung)</span><textarea rows="3" id="recipe-input" placeholder="200 g Kartoffeln, 250 g Blumenkohl, 5 g Öl">'+esc(r?.input||prefill)+'</textarea></label><button class="secondary padded" type="button" id="calc-recipe">Zutaten berechnen</button><div id="recipe-result" class="notice">'+(r?.ingredients?.length?ingredientList(r.ingredients):"")+'</div><label class="field"><span>Kalorien des ganzen Rezepts</span><input id="recipe-kcal" type="number" min="0" step="any" value="'+esc(r?.kcal??"")+'" required></label><div class="form-grid"><label class="field"><span>Fertige Gesamtmenge</span><input id="recipe-yield" type="number" min="0.1" step="any" required value="'+esc(r?.yield??"")+'"></label><label class="field"><span>Einheit</span><select id="recipe-unit"><option '+(r?.unit==="g"?"selected":"")+'>g</option><option '+(r?.unit==="Stück"?"selected":"")+'>Stück</option></select></label></div><label class="field"><span>Noch übrig (leer = gesamte Menge)</span><input id="recipe-remaining" type="number" min="0" step="any" value="'+esc(r?.remaining??"")+'"></label><p class="notice">Speichert nur das Rezept. Erst eine erfasste Portion wird in die Tagesliste eingerechnet.</p><p id="recipe-error" class="inline-error"></p><div class="dialog-actions">'+(r?'<button class="secondary" id="delete-recipe" type="button">Rezept löschen</button>':'')+'<button class="primary">Speichern</button></div></form>');
 let ingredients=r?.ingredients||[];$("#calc-recipe").onclick=()=>{const x=parse($("#recipe-input").value,state.foods,[]);if(x.unknown.length){$("#recipe-error").textContent="Nicht erkannt: "+x.unknown.join("; ");return;}ingredients=x.entries;$("#recipe-kcal").value=Math.round(sum(ingredients)*10)/10;$("#recipe-result").innerHTML=ingredientList(ingredients);$("#recipe-error").textContent="";};
 $("#recipe-form").onsubmit=e=>{e.preventDefault();const name=$("#recipe-name").value.trim(),kcal=Number($("#recipe-kcal").value),qty=Number($("#recipe-yield").value),remaining=$("#recipe-remaining").value===""?qty:Number($("#recipe-remaining").value),unit=$("#recipe-unit").value;if(remaining>qty||remaining<0||qty<=0){$("#recipe-error").textContent="Die Restmenge darf nicht größer als die Gesamtmenge sein.";return;}let val={id:r?.id||uid(),name,kcal,yield:qty,remaining,unit,input:$("#recipe-input").value,ingredients};if(r)state.recipes=state.recipes.map(x=>x.id===r.id?val:x);else state.recipes.push(val);save();render();if(prefill)$("#speech").value="";close();message("Rezept gespeichert.",true);};
 if(r)$("#delete-recipe").onclick=()=>{show("Rezept löschen?",'<p class="dialog-copy">Das Rezept wird aus der Resteliste entfernt. Bereits erfasste Mahlzeiten bleiben unverändert.</p><div class="dialog-actions"><button class="secondary" id="cancel-delete">Abbrechen</button><button class="primary danger" id="confirm-delete">Löschen</button></div>');$("#cancel-delete").onclick=()=>recipeDialog(r);$("#confirm-delete").onclick=()=>{state.recipes=state.recipes.filter(x=>x.id!==r.id);save();render();close();};};
}
function ingredientList(a){return '<ul class="recipe-list">'+a.map(e=>'<li><span>'+esc(e.name)+' · '+(e.amount==null?"":fmt(e.amount,1)+" "+e.unit)+(e.estimate?' · geschätzt':'')+'</span><span>'+fmt(e.kcal)+' kcal</span></li>').join("")+'</ul>';}
function portionDialog(r){show(r.name,'<div class="recipe-detail"><p>'+fmt(r.remaining,1)+' '+esc(r.unit)+' übrig</p></div><form id="portion-form">'+labelField(state.last)+'<label class="field"><span>Gegessene Menge ('+esc(r.unit)+')</span><input id="portion-amount" type="number" min="0.1" max="'+r.remaining+'" step="any" required></label><p id="portion-calc" class="notice"></p><button class="primary">Portion eintragen</button></form>');$("#portion-amount").oninput=()=>{$("#portion-calc").textContent=fmt(Number($("#portion-amount").value)*r.kcal/r.yield)+" kcal";};$("#portion-form").onsubmit=e=>{e.preventDefault();let q=Number($("#portion-amount").value);if(q<=0||q>r.remaining)return;add([mk(r.name,q,r.unit,r.kcal*q/r.yield,true,{recipeId:r.id})],$("#entry-group").value.trim()||state.last);close();message("Portion gespeichert.",true);};}
function foodList(){
 show("Meine Lebensmittel",'<button class="primary padded" id="add-food">+ Lebensmittel hinzufügen</button><input id="food-search" placeholder="Lebensmittel suchen" aria-label="Lebensmittel suchen"><p class="notice">Deine Werte haben Vorrang. Fehlende Lebensmittel werden durch geschätzte Standardwerte ergänzt. Tippe auf den Stift, um einen Wert anzupassen.</p><div class="foodlist" id="food-list"></div>');
 const draw=()=>{const q=Core.norm($("#food-search").value);$("#food-list").innerHTML=foodOptions(state.foods).filter(f=>!q||Core.norm([f.name,...f.aliases].join(" ")).includes(q)).map(f=>'<div class="food-item"><div><strong>'+esc(f.name)+'</strong><div class="small">'+fmt(f.rate,1)+' kcal / 100 '+esc(f.basis)+(f.estimate?' · geschätzt':'')+(!state.foods.some(x=>x.id===f.id)?' · Standardwert':'')+'</div></div><button data-food="'+esc(f.id)+'" aria-label="'+esc(f.name)+' bearbeiten">✎</button></div>').join("");};draw();$("#food-search").oninput=draw;$("#add-food").onclick=()=>foodDialog();
}
function foodDialog(f=null){
 const stored=!!f&&state.foods.some(x=>x.id===f.id);
 show(f?"Lebensmittel bearbeiten":"Neues Lebensmittel",'<form id="food-form"><label class="field"><span>Name</span><input id="food-name" required value="'+esc(f?.name||"")+'"></label><label class="field"><span>Weitere gesprochene Namen (durch Komma getrennt)</span><input id="food-alias" value="'+esc(f?.aliases.join(", ")||"")+'"></label><div class="form-grid"><label class="field"><span>kcal pro 100</span><input id="food-rate" type="number" min="0" step="any" required value="'+esc(f?.rate??"")+'"></label><label class="field"><span>Einheit</span><select id="food-basis"><option '+(f?.basis==="g"?"selected":"")+'>g</option><option '+(f?.basis==="ml"?"selected":"")+'>ml</option></select></label></div><label><input id="food-est" type="checkbox" style="width:auto;min-height:auto" '+(f?.estimate?"checked":"")+'> Schätzwert</label><div class="dialog-actions">'+(stored?'<button type="button" id="delete-food" class="secondary">Eigenen Wert entfernen</button>':'')+'<button class="primary">Speichern</button></div></form><button class="text-btn" id="back-food">Zurück zur Liste</button>');
 $("#food-form").onsubmit=e=>{e.preventDefault();let v={id:f?.id||uid(),name:$("#food-name").value.trim(),aliases:$("#food-alias").value.split(",").map(x=>x.trim()).filter(Boolean),rate:Number($("#food-rate").value),basis:$("#food-basis").value,estimate:$("#food-est").checked};if(stored)state.foods=state.foods.map(x=>x.id===f.id?v:x);else state.foods.push(v);save();foodList();};
 $("#back-food").onclick=foodList;if(stored)$("#delete-food").onclick=()=>{state.foods=state.foods.filter(x=>x.id!==f.id);save();foodList();};
}
function decodeSettings(text){
 if(typeof text!=="string"||text.length>500000)throw Error();
 let cfg=JSON.parse(text.trim());
 if(cfg.v===2&&Array.isArray(cfg.f)&&Array.isArray(cfg.b)){
  const foods=cfg.f.map((x,i)=>({id:"f"+i,name:x[0],rate:x[1],aliases:typeof x[2]==="string"&&x[2]?x[2].split(","):[],estimate:x[3]===1,basis:x[4]===1?"ml":"g"}));
  const breakfast=cfg.b.map(x=>({foodId:"f"+x[0],amount:x[1],unit:x[2]===1?"ml":"g"}));
  cfg={version:1,foods,breakfast};
 }
 if(cfg.version!==1||!Array.isArray(cfg.foods)||!cfg.foods.length||!Array.isArray(cfg.breakfast)||!cfg.foods.every(f=>typeof f.id==="string"&&typeof f.name==="string"&&f.name.trim()&&Number.isFinite(f.rate)&&f.rate>=0&&Array.isArray(f.aliases)&&f.aliases.every(a=>typeof a==="string")&&["g","ml"].includes(f.basis))||!cfg.breakfast.every(b=>cfg.foods.some(f=>f.id===b.foodId)&&Number.isFinite(b.amount)&&b.amount>0&&["g","ml"].includes(b.unit)))throw Error();
 return cfg;
}
function importDialog(){
 show("Persönliche Einstellungen",'<form id="import-form"><p class="dialog-copy">Kopiere den Importtext aus dem Chat und füge ihn hier ein. Die Daten bleiben auf diesem Gerät.</p><label class="field"><span>Importtext</span><textarea id="import-text" class="import-text" rows="4" placeholder="Hier den kopierten Text einfügen"></textarea></label><p class="notice">Oder wähle eine vorhandene JSON-Datei aus.</p><button class="secondary padded" type="button" id="import-file">Datei auswählen</button><input id="settings-file" type="file" accept=".json,.txt,application/json,text/plain" hidden><p class="inline-error" id="import-error"></p><button class="primary" type="submit">Übernehmen</button></form><button class="text-btn" id="return-settings">Zurück</button>');
 $("#return-settings").onclick=settingsDialog;
 $("#import-file").onclick=()=>$("#settings-file").click();
 $("#settings-file").onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>500000)throw Error();$("#import-text").value=await file.text();}catch{$("#import-error").textContent="Die Datei konnte nicht gelesen werden.";}};
 $("#import-form").onsubmit=e=>{e.preventDefault();try{
  const cfg=decodeSettings($("#import-text").value);
  if(!confirm("Lebensmittelwerte und Standardfrühstück übernehmen? Bereits erfasste Mahlzeiten und Rezepte bleiben unverändert."))return;
  const incomingNames=new Set(cfg.foods.map(f=>Core.norm(f.name)));
  const existingCustom=state.foods.filter(f=>!/^g[0-9]+$/.test(f.id)&&!/^f[0-9]+$/.test(f.id)&&!incomingNames.has(Core.norm(f.name))&&!cfg.foods.some(x=>x.id===f.id));
  state.foods=[...cfg.foods,...existingCustom];state.breakfast=cfg.breakfast;save();render();close();message("Persönliche Einstellungen übernommen.",true);
 }catch{$("#import-error").textContent="Der Importtext ist nicht gültig. Bitte kopiere ihn vollständig aus dem Chat.";}};
}
function settingsDialog(){
 show("Einstellungen",'<button class="secondary padded" id="open-foods">Meine Lebensmittel</button><button class="secondary padded" id="open-breakfast">Standardfrühstück</button><button class="secondary padded" id="import-settings">Persönliche Einstellungen importieren</button><p class="notice">Deine persönlichen Daten werden nur in diesem Browser gespeichert.</p>');
 $("#open-foods").onclick=foodList;
 $("#open-breakfast").onclick=breakfastDialog;
 $("#import-settings").onclick=importDialog;
}
function breakfastDialog(){
 const pre=state.breakfast.map(b=>{const f=foodById(b.foodId,state.foods);return f?b.amount+" "+b.unit+" "+f.name:"";}).filter(Boolean).join(", ");
 show("Standardfrühstück",'<form id="breakfast-form"><label class="field"><span>Lebensmittel und Mengen</span><textarea rows="4" id="breakfast-input" placeholder="z. B. 40 g Haferflocken, 150 g Joghurt">'+esc(pre)+'</textarea></label><p class="notice">Speichere hier deine üblichen Zutaten. Später kannst du „Frühstück wie immer“ sprechen und einzelne Mengen ergänzen.</p><p id="breakfast-error" class="inline-error"></p><button class="primary">Speichern</button></form><button class="text-btn" id="return-settings">Zurück</button>');
 $("#return-settings").onclick=settingsDialog;$("#breakfast-form").onsubmit=e=>{e.preventDefault();const input=$("#breakfast-input").value.trim();
 const r=input?parse(input,state.foods,[]):{unknown:[],entries:[]};if(r.unknown.length||r.entries.some(x=>!x.foodId)){$("#breakfast-error").textContent="Bitte bekannte Lebensmittel mit Menge eingeben: "+r.unknown.join("; ");return;}
 state.breakfast=r.entries.map(x=>({foodId:x.foodId,amount:x.amount,unit:x.unit}));save();close();message("Standardfrühstück gespeichert.",true);
 };
}
$("#settings").onclick=settingsDialog;
document.addEventListener("click",e=>{
 const edit=e.target.closest("[data-edit]");if(edit){const m=state.meals.find(m=>m.items.some(x=>x.id===edit.dataset.edit));if(m)entryDialog(m.items.find(x=>x.id===edit.dataset.edit),m);}
 const p=e.target.closest("[data-portion]");if(p){const r=state.recipes.find(x=>x.id===p.dataset.portion);if(r)portionDialog(r);}
 const re=e.target.closest("[data-recipe-edit]");if(re){const r=state.recipes.find(x=>x.id===re.dataset.recipeEdit);if(r)recipeDialog(r);}
 const f=e.target.closest("[data-food]");if(f){const food=foodById(f.dataset.food,state.foods);if(food)foodDialog(food);}
 if(e.target.id==="cancel-reset")close();
 if(e.target.id==="confirm-reset"){state.meals=[];state.last="Mahlzeit";save();render();close();message("");$("#speech").value="";}
});
$("#help").onclick=()=>show("So funktioniert’s",'<p class="dialog-copy">Sprich über das Mikrofon oder über die Diktierfunktion deiner Tastatur. Die Wörter werden in das Textfeld übernommen. Prüfe den erkannten Text, tippe auf „Eintragen“. Die App erkennt typische Lebensmittel und Mengen anhand deiner persönlichen Liste und ergänzend geschätzter Standardwerte; sie verwendet keine KI und kann freie Formulierungen nicht immer verstehen.</p><p class="dialog-copy">„Frühstück wie immer“ fügt dein unter Einstellungen gespeichertes Standardfrühstück hinzu. „Plus 5 g Öl“ ergänzt die letzte Mahlzeit. Nachträgliche Korrekturen sind über das Stiftsymbol möglich. Unklare Mengen speichern wir nicht automatisch.</p><p class="dialog-copy">Der Papierkorb löscht die Tagesliste, nicht die Rezepte oder Lebensmittel. Kalorien werden neutral erfasst; Schätzungen sind gekennzeichnet. Die App speichert Daten im lokalen Browserspeicher. Summen werden aus ungerundeten Einzelwerten berechnet. Browser-Spracherkennung kann einen Online-Dienst des Browsers verwenden und benötigt ggf. die Mikrofonfreigabe.</p><button class="primary" id="help-close">Verstanden</button>');document.addEventListener("click",e=>{if(e.target.id==="help-close")close();});
let recognition=null,listening=false;
$("#mic").onclick=()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){$("#speech").focus();message("Direkte Spracherkennung ist hier nicht verfügbar. Nutze das Mikrofon deiner Handy-Tastatur im Textfeld.");return;}
 if(listening&&recognition){recognition.stop();return;}
 try{recognition=new SR();recognition.lang="de-DE";recognition.interimResults=true;recognition.continuous=false;
 const orig=$("#speech").value.trim();recognition.onstart=()=>{listening=true;$("#mic").classList.add("listening");$("#mic").setAttribute("aria-label","Spracheingabe beenden");message("Ich höre zu …",true);};
 recognition.onresult=e=>{let words=Array.from(e.results).map(x=>x[0].transcript).join(" ");$("#speech").value=(orig?orig+" ":"")+words;};
 recognition.onerror=()=>{message("Spracherkennung nicht verfügbar. Bitte nutze die Tastatur-Diktierfunktion oder gib den Text ein.");};
 recognition.onend=()=>{listening=false;$("#mic").classList.remove("listening");$("#mic").setAttribute("aria-label","Spracheingabe starten");if($("#feedback").textContent==="Ich höre zu …")message("Text prüfen und eintragen.",true);};recognition.start();}catch{message("Mikrofon konnte nicht gestartet werden. Verwende die Tastatur-Diktierfunktion.");}
};
render();
