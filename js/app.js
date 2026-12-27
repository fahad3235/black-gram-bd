"use strict";
const $=s=>document.querySelector(s);
let lang=localStorage.getItem("blackgram-lang")||"en";
let tab="guide", vFilter="all", vSearch="";
const T={
 en:{sub:"Mashkalai (Vigna mungo) in Bangladesh — varieties, sowing planner, kumro bori, nutrition. Fully offline.",
  tabs:{guide:"Guide",varieties:"Varieties",planner:"Planner",log:"Harvest log",quiz:"Quiz"},
  warnT:"Read the labels",warnB:"Banglapedia's older national average (714 kg/ha), GAU variety-table yields and trial yields are different eras and methods. They must not be averaged. Prices shown are dated snapshots, not live prices.",
  nutriT:"Nutrition scaler (USDA FDC 174259, raw seed)",grams:"Grams of dry black gram",calc:"Calculate",badGrams:"Enter grams between 1 and 5000.",
  search:"Search varieties (EN/বাংলা)",all:"All",improved:"Improved",traditional:"Traditional",
  yield:"Yield",days:"Duration",kgHa:"kg/ha",day:"days",
  planT:"Sowing planner (labelled estimates)",area:"Area",unit:"Unit",variety:"Variety",sown:"Sowing date",plan:"Plan",
  units:{decimal:"decimal (শতাংশ)",bigha:"bigha (বিঘা)",acre:"acre",hectare:"hectare"},
  badPlan:"Check area, unit, variety and date.",
  boriT:"Kumro bori ratio (5 kg ash gourd : 2 kg black gram)",dalKg:"Black gram dal (kg)",boriBtn:"Calculate bori mix",badDal:"Enter dal kg between 0.1 and 1000.",
  logT:"Harvest log (this device only)",place:"Place",date:"Harvest date",kg:"Harvest (kg)",add:"Add entry",
  empty:"No entries yet.",badLog:"Place required, date must not be in the future, kg must be positive.",
  exp:"Export JSON",imp:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"Total",
  quizT:"Quiz — from the verified facts",score:"Score",best:"Best",
  foot:"Sources: Banglapedia; BARI handbook & Kishoreganj report via Agro News Today; GAU Digital Herbarium; USDA FDC 174259; Bangladesh J. Nuclear Agric. 2023. Verified 2026-12-27. No network requests."},
 bn:{sub:"বাংলাদেশে মাষকলাই (Vigna mungo) — জাত, বপন পরিকল্পনা, কুমড়ো বড়ি, পুষ্টি। সম্পূর্ণ অফলাইন।",
  tabs:{guide:"গাইড",varieties:"জাত",planner:"পরিকল্পনা",log:"ফসল খাতা",quiz:"কুইজ"},
  warnT:"লেবেল পড়ুন",warnB:"বাংলাপিডিয়ার পুরনো জাতীয় গড় (৭১৪ কেজি/হেক্টর), জিএইউ জাত-টেবিলের ফলন ও পরীক্ষার ফলন ভিন্ন সময় ও পদ্ধতির। এগুলো গড় করা যাবে না। দেখানো দাম তারিখসহ স্ন্যাপশট, লাইভ দাম নয়।",
  nutriT:"পুষ্টি হিসাব (ইউএসডিএ FDC 174259, কাঁচা বীজ)",grams:"শুকনো মাষকলাই (গ্রাম)",calc:"হিসাব করুন",badGrams:"১ থেকে ৫০০০ গ্রামের মধ্যে দিন।",
  search:"জাত খুঁজুন (EN/বাংলা)",all:"সব",improved:"উন্নত",traditional:"ঐতিহ্যবাহী",
  yield:"ফলন",days:"মেয়াদ",kgHa:"কেজি/হেক্টর",day:"দিন",
  planT:"বপন পরিকল্পনা (লেবেলসহ অনুমান)",area:"জমির পরিমাণ",unit:"একক",variety:"জাত",sown:"বপনের তারিখ",plan:"পরিকল্পনা",
  units:{decimal:"শতাংশ",bigha:"বিঘা",acre:"একর",hectare:"হেক্টর"},
  badPlan:"পরিমাণ, একক, জাত ও তারিখ ঠিক করুন।",
  boriT:"কুমড়ো বড়ির অনুপাত (৫ কেজি চাল কুমড়ো : ২ কেজি মাষকলাই)",dalKg:"মাষকলাই ডাল (কেজি)",boriBtn:"বড়ির মিশ্রণ হিসাব",badDal:"০.১ থেকে ১০০০ কেজির মধ্যে ডাল দিন।",
  logT:"ফসল খাতা (শুধু এই ডিভাইসে)",place:"স্থান",date:"ফসল তোলার তারিখ",kg:"ফসল (কেজি)",add:"যোগ করুন",
  empty:"এখনো কোনো এন্ট্রি নেই।",badLog:"স্থান দরকার, তারিখ ভবিষ্যতের হতে পারবে না, কেজি ধনাত্মক হতে হবে।",
  exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"মোট",
  quizT:"কুইজ — যাচাই করা তথ্য থেকে",score:"স্কোর",best:"সেরা",
  foot:"উৎস: বাংলাপিডিয়া; অ্যাগ্রো নিউজ টুডের মাধ্যমে বারি হ্যান্ডবুক ও কিশোরগঞ্জ প্রতিবেদন; জিএইউ ডিজিটাল হার্বেরিয়াম; ইউএসডিএ FDC 174259; বাংলাদেশ জে. নিউক্লিয়ার অ্যাগ্রিক. ২০২৩। যাচাই ২০২৬-১২-২৭। কোনো নেটওয়ার্ক অনুরোধ নেই।"}};
const t=()=>T[lang], num=x=>lang==="bn"?bnDigits(x):String(x);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("#langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("#subtitle").textContent=t().sub; $("#foot").textContent=t().foot;
 $("#tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}">${t().tabs[k]}</button>`).join("");
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 ({guide:renderGuide,varieties:renderVarieties,planner:renderPlanner,log:renderLog,quiz:renderQuiz})[tab]();
}
function renderGuide(){
 $("#app").innerHTML=`<section class="card warn"><h2>${t().warnT}</h2><p>${t().warnB}</p></section>
 <div class="grid">${FACTS.map(f=>`<article class="card"><h3>${lang==="bn"?f.tBn:f.tEn}</h3><p>${lang==="bn"?f.bBn:f.bEn}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>
 <section class="card"><h2>${t().nutriT}</h2><label for="grams">${t().grams}</label>
 <input id="grams" type="number" value="100" min="1"><button class="act" id="nutriBtn" type="button">${t().calc}</button>
 <div id="nutriOut"></div></section>`;
 $("#nutriBtn").onclick=()=>{const n=nutrition(parseFloat($("#grams").value));
  $("#nutriOut").innerHTML=n.error?`<div class="error">${t().badGrams}</div>`:
  `<div class="result">${num(n.kcal)} kcal · protein ${num(n.protein)} g · fibre ${num(n.fiber)} g · carb ${num(n.carb)} g · fat ${num(n.fat)} g · iron ${num(n.iron)} mg</div>`;};
}
function renderVarieties(){
 const list=VARIETIES.filter(v=>(vFilter==="all"||v.tag===vFilter)&&
  (v.name+" "+v.bn).toLowerCase().includes(vSearch.toLowerCase()));
 $("#app").innerHTML=`<label for="vSearch">${t().search}</label><input id="vSearch" value="${esc(vSearch)}">
 <div>${["all","improved","traditional"].map(f=>`<button type="button" class="chip" data-f="${f}" aria-pressed="${vFilter===f}">${t()[f]}</button>`).join("")}</div>
 <div class="grid">${list.map(v=>`<article class="card"><h3>${lang==="bn"?v.bn:v.name}</h3>
 <p>${t().yield}: ${num(v.yieldLow)}–${num(v.yieldHigh)} ${t().kgHa}<br>${t().days}: ${num(v.daysLow)}–${num(v.daysHigh)} ${t().day}</p>
 <p>${lang==="bn"?v.dBn:v.dEn}</p></article>`).join("")||`<p class="empty">${t().empty}</p>`}</div>`;
 $("#vSearch").oninput=e=>{vSearch=e.target.value;const p=e.target.selectionStart;renderVarieties();const el=$("#vSearch");el.focus();el.setSelectionRange(p,p);};
 document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{vFilter=b.dataset.f;renderVarieties();});
}
function renderPlanner(){
 $("#app").innerHTML=`<section class="card"><h2>${t().planT}</h2>
 <label for="pArea">${t().area}</label><input id="pArea" type="number" value="1" min="0" step="any">
 <label for="pUnit">${t().unit}</label><select id="pUnit">${Object.keys(UNITS).map(u=>`<option value="${u}"${u==="acre"?" selected":""}>${t().units[u]}</option>`).join("")}</select>
 <label for="pVar">${t().variety}</label><select id="pVar">${VARIETIES.map((v,i)=>`<option value="${i}"${i===2?" selected":""}>${lang==="bn"?v.bn:v.name}</option>`).join("")}</select>
 <label for="pDate">${t().sown}</label><input id="pDate" type="date" value="2026-08-20">
 <button class="act" id="planBtn" type="button">${t().plan}</button><div id="planOut"></div></section>
 <section class="card"><h2>${t().boriT}</h2>
 <label for="bDal">${t().dalKg}</label><input id="bDal" type="number" value="2" min="0" step="any">
 <button class="act" id="boriBtn" type="button">${t().boriBtn}</button><div id="boriOut"></div></section>`;
 $("#planBtn").onclick=()=>{const p=planner(parseFloat($("#pArea").value),$("#pUnit").value,+$("#pVar").value,$("#pDate").value);
  if(p.error){$("#planOut").innerHTML=`<div class="error">${t().badPlan}</div>`;return;}
  const season=p.season.kharif2?"kharif-II (mid-Aug–mid-Sep)":p.season.kharif1?"kharif-I (late Feb–mid-Mar)":"outside both sowing windows";
  $("#planOut").innerHTML=`<div class="result">${num(p.ha)} ha
Seed (35–40 kg/ha): ${num(p.seedLowKg)}–${num(p.seedHighKg)} kg
Expected yield (variety range): ${num(p.yieldLowKg)}–${num(p.yieldHighKg)} kg
Banglapedia older national average comparison (714 kg/ha): ${num(p.nationalKg)} kg
Maturity window: ${num(p.matureStart)} to ${num(p.matureEnd)}
Season: ${season}</div>`;};
 $("#boriBtn").onclick=()=>{const b=boriCalc(parseFloat($("#bDal").value));
  $("#boriOut").innerHTML=b.error?`<div class="error">${t().badDal}</div>`:
  `<div class="result">${num(b.dalKg)} kg black gram + ${num(b.gourdKg)} kg ash gourd = ${num(b.totalKg)} kg mix (before drying). Soak dal overnight, grind, beat until a drop floats on water, sun-dry 2–3 days.</div>`;};
}
const logKey="blackgram-log";
const loadLog=()=>{try{return JSON.parse(localStorage.getItem(logKey))||[];}catch{return[];}};
function renderLog(){
 const log=loadLog(), total=log.reduce((s,e)=>s+e.kg,0);
 $("#app").innerHTML=`<section class="card"><h2>${t().logT}</h2>
 <label for="lPlace">${t().place}</label><input id="lPlace">
 <label for="lDate">${t().date}</label><input id="lDate" type="date">
 <label for="lKg">${t().kg}</label><input id="lKg" type="number" min="0" step="any">
 <button class="act" id="lAdd" type="button">${t().add}</button><div id="lOut"></div>
 ${log.length?`<table><tr><th>${t().place}</th><th>${t().date}</th><th>${t().kg}</th></tr>
 ${log.map(e=>`<tr><td>${esc(e.place)}</td><td>${num(e.date)}</td><td>${num(e.kg)}</td></tr>`).join("")}</table>
 <p>${t().total}: ${num(Math.round(total*10)/10)} kg</p>`:`<p class="empty">${t().empty}</p>`}
 <label for="lJson">JSON</label><textarea id="lJson" rows="3"></textarea>
 <button class="act" id="lExp" type="button">${t().exp}</button><button class="act" id="lImp" type="button">${t().imp}</button>
 <label for="lDel">${t().eraseHint}</label><input id="lDel">
 <button class="ghost" id="lErase" type="button">${t().erase}</button></section>`;
 $("#lAdd").onclick=()=>{const e={place:$("#lPlace").value.trim(),date:$("#lDate").value,kg:parseFloat($("#lKg").value)};
  const v=validateLog(e,new Date().toISOString().slice(0,10));
  if(v.error){$("#lOut").innerHTML=`<div class="error">${t().badLog}</div>`;return;}
  log.push(e);localStorage.setItem(logKey,JSON.stringify(log));renderLog();};
 $("#lExp").onclick=()=>{$("#lJson").value=JSON.stringify(log);};
 $("#lImp").onclick=()=>{try{const a=JSON.parse($("#lJson").value);
   if(!Array.isArray(a)||a.some(e=>validateLog(e,new Date().toISOString().slice(0,10)).error))throw 0;
   localStorage.setItem(logKey,JSON.stringify(a));renderLog();}
  catch{$("#lOut").innerHTML=`<div class="error">${t().badLog}</div>`;}};
 $("#lErase").onclick=()=>{if($("#lDel").value==="DELETE"){localStorage.removeItem(logKey);renderLog();}};
}
function renderQuiz(){
 const best=+(localStorage.getItem("blackgram-quiz-best")||0);
 $("#app").innerHTML=`<section class="card"><h2>${t().quizT}</h2><p>${t().best}: ${num(best)}/${num(QUIZ.length)}</p>
 ${QUIZ.map((q,i)=>`<div class="card"><h3>${num(i+1)}. ${lang==="bn"?q.qBn:q.qEn}</h3>
 ${(lang==="bn"?q.oBn:q.oEn).map((o,j)=>`<button type="button" class="opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}</div>`).join("")}
 <div id="quizOut"></div></section>`;
 const picked={};
 document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
  const i=+b.dataset.q; if(i in picked)return; picked[i]=+b.dataset.o;
  document.querySelectorAll(`[data-q="${i}"]`).forEach(x=>{
   if(+x.dataset.o===QUIZ[i].a)x.classList.add("right");
   else if(x===b)x.classList.add("wrong");});
  if(Object.keys(picked).length===QUIZ.length){
   const s=QUIZ.filter((q,i)=>picked[i]===q.a).length;
   if(s>best)localStorage.setItem("blackgram-quiz-best",s);
   $("#quizOut").innerHTML=`<div class="result">${t().score}: ${num(s)}/${num(QUIZ.length)}</div>`;}});
}
$("#langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("blackgram-lang",lang);render();};
render();
