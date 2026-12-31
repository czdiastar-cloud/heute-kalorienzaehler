(function(root){
"use strict";
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
const norm=s=>String(s).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[–—]/g,"-").replace(/[^a-z0-9., +\-]/g," ").replace(/\s+/g," ").trim();
const seed=[{"id":"g0","name":"Apfel","rate":52,"aliases":["aepfel"],"estimate":true,"basis":"g"},{"id":"g1","name":"Banane","rate":89,"aliases":["bananen"],"estimate":true,"basis":"g"},{"id":"g2","name":"Birne","rate":57,"aliases":["birnen"],"estimate":true,"basis":"g"},{"id":"g3","name":"Orange","rate":47,"aliases":["orangen"],"estimate":true,"basis":"g"},{"id":"g4","name":"Erdbeeren","rate":32,"aliases":["erdbeere"],"estimate":true,"basis":"g"},{"id":"g5","name":"Mango","rate":60,"aliases":["mangos","tk mango"],"estimate":true,"basis":"g"},{"id":"g6","name":"Weintrauben","rate":69,"aliases":["trauben"],"estimate":true,"basis":"g"},{"id":"g7","name":"Honigmelone","rate":36,"aliases":["honig melone"],"estimate":true,"basis":"g"},{"id":"g8","name":"Kaki","rate":70,"aliases":["kakis"],"estimate":true,"basis":"g"},{"id":"g9","name":"Karotten","rate":39,"aliases":["karotte","moehren","moehre"],"estimate":true,"basis":"g"},{"id":"g10","name":"Brokkoli","rate":34,"aliases":["broccoli"],"estimate":true,"basis":"g"},{"id":"g11","name":"Blumenkohl","rate":25,"aliases":["blumenkohls"],"estimate":true,"basis":"g"},{"id":"g12","name":"Zucchini","rate":17,"aliases":["zuchini"],"estimate":true,"basis":"g"},{"id":"g13","name":"Kartoffeln, gekocht","rate":77,"aliases":["kartoffeln","kartoffel","gekochte kartoffeln"],"estimate":true,"basis":"g"},{"id":"g14","name":"Kartoffeln, roh","rate":77,"aliases":["rohe kartoffeln","kartoffeln roh"],"estimate":true,"basis":"g"},{"id":"g15","name":"Süßkartoffeln","rate":86,"aliases":["suesskartoffel"],"estimate":true,"basis":"g"},{"id":"g16","name":"Zwiebeln","rate":40,"aliases":["zwiebel"],"estimate":true,"basis":"g"},{"id":"g17","name":"Paprika","rate":31,"aliases":["paprikas"],"estimate":true,"basis":"g"},{"id":"g18","name":"Gurke","rate":15,"aliases":["gurken"],"estimate":true,"basis":"g"},{"id":"g19","name":"Tomaten","rate":18,"aliases":["tomate"],"estimate":true,"basis":"g"},{"id":"g20","name":"Spinat","rate":23,"aliases":["blattspinat"],"estimate":true,"basis":"g"},{"id":"g21","name":"Kohlrabi","rate":27,"aliases":["kohl rabi"],"estimate":true,"basis":"g"},{"id":"g22","name":"Fenchel","rate":31,"aliases":[],"estimate":true,"basis":"g"},{"id":"g23","name":"Kürbis","rate":26,"aliases":["kuerbis"],"estimate":true,"basis":"g"},{"id":"g24","name":"Rotkohl, roh","rate":31,"aliases":["rotkohl"],"estimate":true,"basis":"g"},{"id":"g25","name":"Pak Choi","rate":13,"aliases":["pakchoi","pack choi"],"estimate":true,"basis":"g"},{"id":"g26","name":"Spitzkohl","rate":24,"aliases":["spitz kohl"],"estimate":true,"basis":"g"},{"id":"g27","name":"Chicorée","rate":17,"aliases":["chicoree"],"estimate":true,"basis":"g"},{"id":"g28","name":"Grünkohl","rate":35,"aliases":["gruenkohl"],"estimate":true,"basis":"g"},{"id":"g29","name":"Rote Bete","rate":43,"aliases":["rote beete"],"estimate":true,"basis":"g"},{"id":"g30","name":"Erbsen","rate":81,"aliases":[],"estimate":true,"basis":"g"},{"id":"g31","name":"Salat","rate":15,"aliases":["salatblaetter"],"estimate":true,"basis":"g"},{"id":"g32","name":"Haferflocken","rate":370,"aliases":["hafer flakes","haferflakes"],"estimate":true,"basis":"g"},{"id":"g33","name":"Reis, gekocht","rate":130,"aliases":["gekochter reis","basmatireis gekocht","basmati reis","basmatireis","reis"],"estimate":true,"basis":"g"},{"id":"g34","name":"Reis, trocken","rate":350,"aliases":["langkornreis","reis trocken","ungekochter reis"],"estimate":true,"basis":"g"},{"id":"g35","name":"Nudeln, trocken","rate":350,"aliases":["nudeln","reisnudeln"],"estimate":true,"basis":"g"},{"id":"g36","name":"Hirse, trocken","rate":350,"aliases":["hirse"],"estimate":true,"basis":"g"},{"id":"g37","name":"Hafermehl","rate":370,"aliases":["hafer mehl"],"estimate":true,"basis":"g"},{"id":"g38","name":"Reismehl","rate":360,"aliases":["reis mehl"],"estimate":true,"basis":"g"},{"id":"g39","name":"Kartoffelmehl","rate":350,"aliases":["kartoffelstaerke"],"estimate":true,"basis":"g"},{"id":"g40","name":"Paniermehl","rate":350,"aliases":["semmelbroesel"],"estimate":true,"basis":"g"},{"id":"g41","name":"Brot","rate":250,"aliases":[],"estimate":true,"basis":"g"},{"id":"g42","name":"Reiswaffeln","rate":380,"aliases":["reiswaffel"],"estimate":true,"basis":"g"},{"id":"g43","name":"Joghurt","rate":65,"aliases":[],"estimate":true,"basis":"g"},{"id":"g44","name":"Milch","rate":60,"aliases":[],"estimate":true,"basis":"g"},{"id":"g45","name":"Hafermilch","rate":45,"aliases":["haferdrink","hafer milch"],"estimate":true,"basis":"g"},{"id":"g46","name":"Kokosjoghurt","rate":100,"aliases":["kokos joghurt"],"estimate":true,"basis":"g"},{"id":"g47","name":"Sahne","rate":190,"aliases":[],"estimate":true,"basis":"g"},{"id":"g48","name":"Kokosmilch","rate":200,"aliases":["kokos milch"],"estimate":true,"basis":"g"},{"id":"g49","name":"Öl","rate":884,"aliases":["oel","pflanzenoel","hanfoel","kokosoel"],"estimate":true,"basis":"g"},{"id":"g50","name":"Butter","rate":740,"aliases":[],"estimate":true,"basis":"g"},{"id":"g51","name":"Mandeln","rate":580,"aliases":["mandel"],"estimate":true,"basis":"g"},{"id":"g52","name":"Rosinen","rate":300,"aliases":["rosine"],"estimate":true,"basis":"g"},{"id":"g53","name":"Datteln","rate":280,"aliases":["dattel"],"estimate":true,"basis":"g"},{"id":"g54","name":"Pistazienkerne","rate":560,"aliases":["pistazien ohne schale"],"estimate":true,"basis":"g"},{"id":"g55","name":"Pistazien mit Schale","rate":280,"aliases":["pistazien"],"estimate":true,"basis":"g"},{"id":"g56","name":"Mandelmus","rate":620,"aliases":[],"estimate":true,"basis":"g"},{"id":"g57","name":"Honig","rate":304,"aliases":[],"estimate":true,"basis":"g"},{"id":"g58","name":"Zucker","rate":400,"aliases":[],"estimate":true,"basis":"g"},{"id":"g59","name":"Wasser","rate":0,"aliases":[],"estimate":true,"basis":"g"},{"id":"g60","name":"Salz","rate":0,"aliases":[],"estimate":true,"basis":"g"}];
const matchFood=(s,foods)=>{
 const t=norm(s).replace(/-/g," ").replace(/\b(nochmal|noch|weitere|zusaetzlich|rohgewicht|roh gewogen|trocken gewogen|bereits|gewogen|dazu|komplett|alles|mit|und|plus|von|dem|der|den|meine[nr]?|meinem|mein)\b/g," ").replace(/\s+/g," ").trim();
 const clean=norm(s).replace(/-/g," ").replace(/\b(nochmal|noch|weitere|zusaetzlich|rohgewicht|roh gewogen|trocken gewogen|bereits|gewogen|dazu|komplett|alles|und|plus)\b/g," ").replace(/\s+/g," ").trim();
 let best=null,score=-1;
 for(const f of foods)for(const alias of [f.name,...f.aliases]){
  const a=norm(alias).replace(/-/g," ");
  const a2=a.replace(/\b(meine[nr]?|mein|mit)\b/g," ").replace(/\s+/g," ").trim();
  if(clean===a||t===a2){const z=1000+a.length;if(z>score){best=f;score=z;}}
  else if(a.length>=3&&new RegExp("(^| )"+a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($| )").test(clean)){const z=a.length;if(z>score){score=z;best=f;}}
 }
 return best;
};
// Personal values always take priority over built-in estimates.
const foodKey=s=>norm(s).replace(/[-,]/g," ").replace(/\s+/g," ").trim();
const foodKeys=f=>new Set([f.name,...f.aliases].map(foodKey));
function localOverride(standard,foods){
 const byId=foods.find(f=>f.id===standard.id);if(byId)return byId;
 const exact=foods.filter(f=>foodKey(f.name)===foodKey(standard.name));if(exact.length===1)return exact[0];
 const keys=foodKeys(standard);
 const related=foods.filter(f=>[...foodKeys(f)].some(k=>keys.has(k)));
 return related.length===1?related[0]:null;
}
function byName(s,foods=[]){
 const local=matchFood(s,foods);if(local)return local;
 const standard=matchFood(s,seed);
 return standard?(localOverride(standard,foods)||standard):null;
}
function foodById(id,foods=[]){
 const local=foods.find(f=>f.id===id);if(local)return local;
 const standard=seed.find(f=>f.id===id);return standard?(localOverride(standard,foods)||standard):null;
}
function foodOptions(foods=[]){
 return [...foods,...seed.filter(f=>!localOverride(f,foods))];
}
const mk=(name,amount,unit,kcal,estimate=false,extra={})=>({id:uid(),name,amount,unit,kcal,estimate,...extra});
function foodEntry(f,q,u){return mk(f.name,q,u,q*f.rate/100,f.estimate||u!==f.basis,{foodId:f.id});}
const nums=["null","eins","zwei","drei","vier","fuenf","sechs","sieben","acht","neun","zehn","elf","zwoelf","dreizehn","vierzehn","fuenfzehn","sechzehn","siebzehn","achtzehn","neunzehn"]; const tens=["","","zwanzig","dreissig","vierzig","fuenfzig","sechzig","siebzig","achtzig","neunzig"];
let words={ein:1,eine:1,einen:1,einem:1,halbe:0.5,halben:0.5,halb:0.5};nums.forEach((v,i)=>words[v]=i);for(let n=20;n<100;n++){let o=n%10;words[(o?(o===1?"ein":nums[o])+"und":"")+tens[Math.floor(n/10)]]=n;}for(let n=100;n<1000;n++){let r=n%100;let base=(Math.floor(n/100)===1?"ein":nums[Math.floor(n/100)])+"hundert";let rest=r===0?"":r<20?nums[r]:((r%10?(r%10===1?"ein":nums[r%10])+"und":"")+tens[Math.floor(r/10)]);words[base+rest]=n;if(n===100)words.hundert=100;if(n>100&&n<200)words["hundert"+rest]=n;}
function prep(x){return norm(x).replace(/\b[a-z]+\b/g,w=>Object.hasOwn(words,w)?String(words[w]):w).replace(/(\d+(?:[.,]\d+)?)\s*(?:minus|-)\s*(\d+(?:[.,]\d+)?)/g,(_,a,b)=>String(Number(a.replace(",","."))-Number(b.replace(",",".")))).replace(/(halber|1\/2)\s+riegel/,"0.5 riegel");}
function mealLabel(s){if(/zweites? mittag/.test(s))return "Zweites Mittagessen";if(/erstes? mittag/.test(s))return "Erstes Mittagessen";if(/fruehstueck/.test(s))return "Frühstück";if(/mittag/.test(s))return "Mittagessen";if(/abend/.test(s))return "Abendessen";if(/snack|nachmittag|zwischendurch/.test(s))return "Snack";return null;}
// Normalize common German dish-name inflections and compound spellings.
const dishEndings=[
 [/kloesschen$|kloesse$|kloessen$|kloss$|klos$/,"kloss"],
 [/knoedel[n]?$/,"knoedel"],
 [/puffer[n]?$/,"puffer"], [/waffeln?$/,"waffel"],
 [/suppen?$/,"suppe"], [/auflaeuf(?:e|en)$|auflauf$/,"auflauf"],
 [/kuchen$/,"kuchen"], [/broetchen$/,"broetchen"],
 [/plaetzchen$/,"plaetzchen"], [/pfannkuchen$/,"pfannkuchen"],
 [/salate[n]?$|salat$/,"salat"], [/gerichte[n]?$|gericht$/,"gericht"],
 [/frikadellen?$/,"frikadelle"], [/buletten?$/,"bulette"],
 [/bratlinge[n]?$|bratling$/,"bratling"], [/burger[n]?$/,"burger"],
 [/muffins?$/,"muffin"], [/pizzen$|pizzas?$|pizza$/,"pizza"],
 [/pasteten?$/,"pastete"], [/rollen?$/,"rolle"],
 [/taschen?$/,"tasche"], [/flammkuchen$/,"flammkuchen"],
 [/eintoepf(?:e|en)$|eintopf$/,"eintopf"], [/sossen$|sosse$/,"sosse"],
 [/milchreis$/,"milchreis"], [/breie$|brei$/,"brei"], [/porridge$/,"porridge"]
];
function recipeWords(s){
 return norm(s).replace(/\b(?:von gestern|vom vortag|von heute|von vorgestern)\b/g," ")
  .replace(/\b(?:und|plus|mit|noch|dazu|zusaetzlich|weiter|gegessen|esse|ich|habe|heute|gestern|vorgestern|bitte)\b/g," ")
  .replace(/^[\s.,+]+|[\s.,+]+$/g,"").replace(/\s+/g," ").trim();
}
function recipeKey(s){
 let key=recipeWords(s).replace(/\bclose\b/g,"kloss").replace(/[^a-z0-9]/g,"");
 for(const [ending,stem] of dishEndings)if(ending.test(key))return key.replace(ending,stem);
 return key;
}
const isDishKey=key=>dishEndings.some(([,stem])=>key.endsWith(stem));
function findRecipes(name,recipes){
 const q=recipeKey(name);if(!q)return [];
 const available=rs=>{let active=rs.filter(r=>Number(r.remaining)>0);return active.length?active:rs;};
 const exact=recipes.filter(r=>recipeKey(r.name)===q);
 const short=recipes.filter(r=>{const n=recipeKey(r.name);return n!==q && q.length>=4 && isDishKey(q) && n.endsWith(q);});
 // A generic dish word can refer to several saved recipes. Never guess.
 if(dishEndings.some(([,stem])=>stem===q))return available([...exact,...short]);
 if(exact.length)return available(exact);
 // Handle regular plural suffixes for otherwise unlisted recipe names.
 const pluralPair=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];return a.length>=5&&["n","en","e","er","s"].some(x=>a+x===b);};
 const inflected=recipes.filter(r=>pluralPair(q,recipeKey(r.name)));
 if(inflected.length)return available(inflected);
 if(short.length)return available(short);
 // Preserve previous support for longer, partial recipe names.
 return available(recipes.filter(r=>{const n=recipeKey(r.name);return q.length>5&&n.length>5&&(n.includes(q)||q.includes(n));}));
}
function parse(input,foods,recipes=[],last="Mahlzeit",breakfast=[]){
 let s=prep(input);let label=mealLabel(s)||last;const entries=[],unknown=[];let consumed={};const standard=/fruehstueck\s+wie\s+immer/.test(s);
 if(standard){if(!breakfast.length)return {entries:[],unknown:["Lege zuerst dein Standardfrühstück unter Einstellungen fest."],label}; for(const item of breakfast){const f=foodById(item.foodId,foods);if(f)entries.push(foodEntry(f,item.amount,item.unit||"g"));}s=s.replace(/fruehstueck\s+wie\s+immer/g,"").replace(/ohne\s+(obst|hafermilch)/g,"");}
 if(/\b(ich meinte|doch nur|korrigiere|stattdessen|nicht gegessen|zurueck|abziehen)\b/.test(s))return {entries:[],unknown:["Bitte korrigiere den betreffenden Eintrag über „Bearbeiten“ oder formuliere die endgültige Menge."],label};
 // Explicit label values, e.g. "40 g Riegel mit 545 kcal pro 100 g".
 s=s.replace(/(\d+(?:[.,]\d+)?)\s*(?:gramm|g\b)\s+(?:von\s+1\s+)?([a-z][a-z -]*?)\s*(?:,\s*der|,\s*die|mit|hat)\s*(\d+(?:[.,]\d+)?)\s*(?:kilokalorien|kalorien|kcal)\s*(?:auf|pro|je)\s*100\s*(?:gramm|g\b)?(?:\s*hat)?/g,(_,q,name,rate)=>{q=Number(q.replace(",","."));rate=Number(rate.replace(",","."));entries.push(mk(name.trim()==="riegel"?"Riegel":name.trim(),q,"g",q*rate/100,false));return " ";});
 s=s.replace(/(?:die\s+)?haelfte\s+(?:von\s+)?(?:1\s+)?riegel\s*[, ]*(?:der\s+|mit\s+|hat\s+)?(\d+(?:[.,]\d+)?)\s*(?:kilokalorien|kalorien|kcal)(?:\s*hat)?/g,(_,q)=>{entries.push(mk("Riegel",0.5,"Stück",Number(q.replace(",","."))/2,false));return " ";});
 // A consumed quantity with an explicit total (not kcal per 100), e.g. "100 g Lebensmittel mit 200 kcal".
 s=s.replace(/(\d+(?:[.,]\d+)?)\s*(gramm|gr\b|g\b|milliliter|ml\b)\s+([a-z][a-z -]*?)\s*(?:,\s*(?:der|die|das)\s+hat\s+|(?:mit|hat|entspricht)\s+(?:insgesamt\s+)?|insgesamt\s+)(\d+(?:[.,]\d+)?)\s*(?:kilokalorien|kalorien|kcal)(?!\s*(?:auf|pro|je)\s*100)(?=\s*(?:$|[.,+]|(?:und|plus|dazu|noch)\b|\d))/g,(_,q,u,name,k)=>{
  q=Number(q.replace(",","."));k=Number(k.replace(",","."));
  u=/milliliter|ml/.test(u)?"ml":"g";name=name.trim().replace(/\s+(?:von gestern|vom vortag|von heute|gegessen)$/,"").trim();
  const food=byName(name,foods);const display=food?.name||({"kloss":"Kloß","kloesse":"Klöße","kloesschen":"Klößchen","riegel":"Riegel"}[name])||(name.charAt(0).toUpperCase()+name.slice(1));
  if(!name||q<=0||!Number.isFinite(q)||!Number.isFinite(k))unknown.push("Ungültige Menge");else entries.push(mk(display,q,u,k,false));
  return " ";
 });
 // turn common item-first calorie statements into value-first
 s=s.replace(/\b(?:\d+(?:[.,]\d+)?)?\s*(riegel|kaese|violife)\s+(?:mit|hat|zu)\s+(\d+(?:[.,]\d+)?)\s*(?:kcal|kilokalorien|kalorien)\b/g,(_,n,q)=>q+" kcal "+n);
 s=s.replace(/\b(\d+(?:[.,]\d+)?)\s*(riegel|kaese)\b(?!\s*(?:mit|hat|zu))/g,(_,q,n)=>q+" stueck "+n);
 // A number directly followed by a matching count-based recipe implies pieces.
 // Preserve the full recipe name and only infer the unit when it can be justified.
 s=s.replace(/\b(\d+(?:[.,]\d+)?)\s+([a-z][a-z -]*)(?=\s*(?:$|[.,+]|\d))/g,(all,q,n)=>{
  if(/^(?:gramm|gr\b|g\b|milliliter|ml\b|stueck(?:e)?\b|kilokalorien|kalorien|kcal|teeloeffel|tl\b)/.test(n))return all;
  const name=recipeWords(n),matches=findRecipes(name,recipes),key=recipeKey(name);
  if(matches.some(r=>r.unit==="Stück")||(!matches.length&&/(?:kloss|puffer)$/.test(key)))return q+" stueck "+n;
  return all;
 });
 s=s.replace(/\b(\d+(?:[.,]\d+)?)\s*(teeloeffel|tl)\s+(omega[- ]?3[- ]?oel|hanfoel|oel)\b/g,(_,q,u,n)=>(Number(q.replace(",","."))*4.6)+" g "+n);
 const pattern=/(\d+(?:[.,]\d+)?)\s*(kilokalorien|kalorien|kcal|gramm|gr\b|g\b|milliliter|ml\b|stueck(?:e)?\b)/g;const ms=[...s.matchAll(pattern)];
 for(let i=0;i<ms.length;i++){
 const m=ms[i],q=Number(m[1].replace(",","."));let u=m[2];u=/kcal|kalorien/.test(u)?"kcal":/stueck/.test(u)?"Stück":/ml|milliliter/.test(u)?"ml":"g";
 let name=recipeWords(s.slice(m.index+m[0].length,ms[i+1]?.index??s.length).replace(/^[\s.,+]*(?:von|mit|mein)\b\s*/,""));
 if(!name&&u==="kcal"){name="Lebensmittel";}if(!Number.isFinite(q)||q<=0){unknown.push("Ungültige Menge");continue;}
 if(u==="kcal"){entries.push(mk(name==="kaese"?"Käse":name==="riegel"?"Riegel":(name||"Lebensmittel"),null,"",q,false));continue;}
 let matches=findRecipes(name,recipes);
 if(matches.length===1){const r=matches[0];if(r.unit!==u){unknown.push("Bitte "+r.name+" in "+r.unit+" eingeben.");continue;}if(q+(consumed[r.id]||0)>r.remaining+1e-6){unknown.push("Für "+r.name+" ist nicht diese Menge gespeichert.");continue;}consumed[r.id]=(consumed[r.id]||0)+q;entries.push(mk(r.name,q,u,r.kcal*q/r.yield,true,{recipeId:r.id}));continue;}
 if(matches.length>1){unknown.push("Mehrere Rezepte passen zu „"+name+"“: "+matches.map(r=>r.name).join(", ")+". Bitte den vollständigen Namen nennen oder in der Rezeptliste auswählen.");continue;}
 if(u==="Stück"){unknown.push("Bitte Kalorien oder Gewicht für „"+name+"“ angeben.");continue;}
 const f=byName(name,foods);if(!f){unknown.push(q+" "+u+" "+(name||"(Lebensmittel fehlt)"));continue;}
 const entry=foodEntry(f,q,u);
 // standard breakfast overrides quantities explicitly entered, instead of duplicating
 if(standard&&entries.some(e=>e.foodId===f.id))entries.splice(entries.findIndex(e=>e.foodId===f.id),1);
 entries.push(entry);
 }
 if(!ms.length&&!standard&&!entries.length)unknown.push("Keine Menge erkannt. Beispiel: 180 g Reis, 5 g Öl.");
 if(!entries.length&&!unknown.length)unknown.push("Keine Lebensmittel erkannt.");
 return {entries,unknown,label};
}
root.Core={seed,uid,norm,byName,foodById,foodOptions,parse,mk,foodEntry};
if(typeof module!=="undefined")module.exports=root.Core;
})(typeof window!=="undefined"?window:globalThis);

