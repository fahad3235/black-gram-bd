"use strict";
/* Black Gram BD — data + pure functions. No DOM, no network.
   Facts verified 2026-12-27; every figure keeps its source label and
   figures from different sources are never averaged together. */
const FACTS=[
{tEn:"Mashkalai, biulir dal, kalai",tBn:"মাষকলাই, বিউলির ডাল, কালাই",
 bEn:"Black gram (Vigna mungo) is mashkalai in Bangladesh; split and skinned it is biulir dal, and in the north simply kalai. Banglapedia notes it has been cultivated in the Indian subcontinent for a long time and is not known in a wild state.",
 bBn:"কালো ডাল (Vigna mungo) বাংলাদেশে মাষকলাই; খোসা ছাড়ানো ভাঙা রূপ বিউলির ডাল, উত্তরে শুধু কালাই। বাংলাপিডিয়া বলছে, উপমহাদেশে এটি দীর্ঘদিন ধরে চাষ হয় এবং বন্য অবস্থায় পাওয়া যায় না।",
 src:"Banglapedia, Black Gram"},
{tEn:"Two sowing seasons",tBn:"দুই বপন মৌসুম",
 bEn:"BBS crop calendar (via Agro News Today): mashkalai sowing runs mid-August to mid-September (kharif-II), harvest in the last three weeks of November. Production guides also list a kharif-I window, late February to mid-March. Seed rate 35–40 kg/ha, rows 30 cm apart.",
 bBn:"বিবিএস ফসল পঞ্জি (অ্যাগ্রো নিউজ টুডের মাধ্যমে): মাষকলাই বপন আগস্টের মাঝামাঝি থেকে সেপ্টেম্বরের মাঝামাঝি (খরিফ-২), ফসল তোলা নভেম্বরের শেষ তিন সপ্তাহে। উৎপাদন নির্দেশিকায় খরিফ-১ জানালাও আছে, ফেব্রুয়ারির শেষ থেকে মার্চের মাঝামাঝি। বীজের হার ৩৫–৪০ কেজি/হেক্টর, সারি ৩০ সেমি দূরে।",
 src:"BBS crop calendar via Agro News Today; production guides"},
{tEn:"Old national figures vs variety yields",tBn:"পুরনো জাতীয় হিসাব বনাম জাতের ফলন",
 bEn:"Banglapedia's older national picture: about 161,000 acres, about 50,000 tonnes, 714 kg/ha, maturity 80–120 days. Released BARI/BINA varieties quote 1,250–1,600 kg/ha. These are different eras and methods — they must not be averaged.",
 bBn:"বাংলাপিডিয়ার পুরনো জাতীয় চিত্র: প্রায় ১,৬১,০০০ একর, প্রায় ৫০,০০০ টন, ৭১৪ কেজি/হেক্টর, পরিপক্বতা ৮০–১২০ দিন। বারি/বিনার ছাড়া জাতগুলোর ফলন ১,২৫০–১,৬০০ কেজি/হেক্টর। এগুলো ভিন্ন সময় ও পদ্ধতির হিসাব — গড় করা যাবে না।",
 src:"Banglapedia; GAU Digital Herbarium variety table"},
{tEn:"BARI Mash-3 (Hemanta)",tBn:"বারি মাষ-৩ (হেমন্ত)",
 bEn:"Bred from Indian lines BMA-2140 × BMA-2038, approved 1996. Plant 35–38 cm, 1,000 seeds weigh 40–45 g, grain protein 21–24%, dal cooks in 30–37 minutes, tolerant to yellow mosaic virus (BARI handbook wording). Yield 1.5–1.6 t/ha; duration quoted 69–75 days in catalogues and 80–85 days in the Kishoreganj haor report — source ranges differ.",
 bBn:"ভারতীয় লাইন BMA-2140 × BMA-2038 থেকে উদ্ভাবিত, অনুমোদন ১৯৯৬। গাছ ৩৫–৩৮ সেমি, ১,০০০ বীজের ওজন ৪০–৪৫ গ্রাম, দানায় প্রোটিন ২১–২৪%, ডাল সেদ্ধ হয় ৩০–৩৭ মিনিটে, হলুদ মোজাইক ভাইরাস সহনশীল (বারি হ্যান্ডবুকের ভাষা)। ফলন ১.৫–১.৬ টন/হেক্টর; মেয়াদ ক্যাটালগে ৬৯–৭৫ দিন, কিশোরগঞ্জ হাওরের প্রতিবেদনে ৮০–৮৫ দিন — উৎসভেদে ভিন্ন।",
 src:"BARI technology handbook via Agro News Today"},
{tEn:"No-till black gram in the haor",tBn:"হাওরে বিনা চাষে মাষকলাই",
 bEn:"In January 2024 BARI's Kishoreganj on-farm division reported BARI Mash-3 sown 30 October 2023 without tillage on 10 acres of Balikhola haor, Karimganj, by 25 farmers — using land soon after floodwater recedes, with Boro rice still plantable afterwards.",
 bBn:"২০২৪ সালের জানুয়ারিতে বারির কিশোরগঞ্জ খামার বিভাগ জানায়, ২৫ জন কৃষক করিমগঞ্জের বালিখোলা হাওরের ১০ একরে ৩০ অক্টোবর ২০২৩ বিনা চাষে বারি মাষ-৩ বুনেছিলেন — বন্যার পানি নামার পরপরই জমি ব্যবহার করে, পরে বোরো ধানও লাগানো যায়।",
 src:"BARI Kishoreganj via Agro News Today, Jan 2024"},
{tEn:"Kumro bori — winter sun-dried dumplings",tBn:"কুমড়ো বড়ি — শীতের রোদে শুকানো",
 bEn:"Ground mashkalai paste beaten with mature ash gourd (chal kumra), dropped in blobs on cloth and sun-dried 2–3 days. A Naogaon report gives 5 kg ash gourd : 2 kg black gram for good bori; the batter is ready when a drop floats on water. Narail makers sold at Tk 250/kg wholesale, Tk 300/kg retail in December 2025 reporting — a dated snapshot, not a live price.",
 bBn:"বাটা মাষকলাইয়ের সঙ্গে পাকা চাল কুমড়ো মিশিয়ে ফেটিয়ে কাপড়ে ফোঁটা ফোঁটা দিয়ে ২–৩ দিন রোদে শুকানো হয়। নওগাঁর এক প্রতিবেদনে ভালো বড়ির অনুপাত ৫ কেজি চাল কুমড়ো : ২ কেজি মাষকলাই; পানিতে ফোঁটা ভাসলে ব্যাটার তৈরি। নড়াইলের কারিগররা ডিসেম্বর ২০২৫-এর প্রতিবেদনে পাইকারি ২৫০ টাকা/কেজি, খুচরা ৩০০ টাকা/কেজি বিক্রি করতেন — এটি তারিখসহ স্ন্যাপশট, লাইভ দাম নয়।",
 src:"Jagonews24 via Agro News Today; Bangla Tribune Naogaon 2021"},
{tEn:"Diseases that cut yield",tBn:"ফলন কমানো রোগ",
 bEn:"Yellow mosaic virus, Cercospora leaf spot and powdery mildew are the main diseases; yellow mosaic alone is reported to cause 10–100% yield loss. Banglapedia also lists downy mildew, rust, leaf spot and hairy caterpillar.",
 bBn:"হলুদ মোজাইক ভাইরাস, সারকোস্পোরা পাতার দাগ ও পাউডারি মিলডিউ প্রধান রোগ; শুধু হলুদ মোজাইকেই ১০–১০০% ফলন ক্ষতির কথা বলা হয়েছে। বাংলাপিডিয়া ডাউনি মিলডিউ, রাস্ট, পাতার দাগ ও লোমশ শুঁয়োপোকার কথাও বলে।",
 src:"Springer Discover Plants mutant study; Banglapedia"},
{tEn:"Nutrition (USDA, raw seed)",tBn:"পুষ্টি (ইউএসডিএ, কাঁচা বীজ)",
 bEn:"USDA FoodData Central FDC 174259 (mungo beans, mature seeds, raw) per 100 g: 341 kcal, 25.2 g protein, 18.3 g fibre, 59 g carbohydrate, 1.64 g fat, 7.57 mg iron. Banglapedia's dried-seed figure is 23.4% protein — a different sample, kept separate. No medical claims are made here.",
 bBn:"ইউএসডিএ ফুডডেটা সেন্ট্রাল FDC 174259 (মুঙ্গো বিন, পরিপক্ব বীজ, কাঁচা) প্রতি ১০০ গ্রামে: ৩৪১ কিলোক্যালরি, ২৫.২ গ্রাম প্রোটিন, ১৮.৩ গ্রাম আঁশ, ৫৯ গ্রাম কার্বোহাইড্রেট, ১.৬৪ গ্রাম চর্বি, ৭.৫৭ মিগ্রা লোহা। বাংলাপিডিয়ার শুকনো বীজের হিসাব ২৩.৪% প্রোটিন — ভিন্ন নমুনা, আলাদা রাখা হয়েছে। এখানে কোনো চিকিৎসা দাবি করা হয় না।",
 src:"USDA FoodData Central FDC 174259; Banglapedia"}];
const VARIETIES=[
{name:"BARI Mash-1 (Pantha)",bn:"বারি মাষ-১ (পান্থা)",tag:"improved",yieldLow:1400,yieldHigh:1500,daysLow:69,daysHigh:75,
 dEn:"Released 1990, Pulses Research Centre, Ishwardi, Pabna. Yield 1,400–1,500 kg/ha (GAU table).",
 dBn:"ছাড়া ১৯৯০, ডাল গবেষণা কেন্দ্র, ঈশ্বরদী, পাবনা। ফলন ১,৪০০–১,৫০০ কেজি/হেক্টর (জিএইউ টেবিল)।"},
{name:"BARI Mash-2 (Sharat)",bn:"বারি মাষ-২ (শরৎ)",tag:"improved",yieldLow:1400,yieldHigh:1500,daysLow:69,daysHigh:75,
 dEn:"Yield 1,400–1,500 kg/ha (GAU table, release 1990; Agro News Today lists 1996 — sources differ). Highest yield 1.82 t/ha at 30×30 cm spacing in a Sher-e-Bangla Agricultural University trial.",
 dBn:"ফলন ১,৪০০–১,৫০০ কেজি/হেক্টর (জিএইউ টেবিলে ছাড়া ১৯৯০; অ্যাগ্রো নিউজ টুডেতে ১৯৯৬ — উৎসে ভিন্নতা)। শেরেবাংলা কৃষি বিশ্ববিদ্যালয়ের পরীক্ষায় ৩০×৩০ সেমি দূরত্বে সর্বোচ্চ ফলন ১.৮২ টন/হেক্টর।"},
{name:"BARI Mash-3 (Hemanta)",bn:"বারি মাষ-৩ (হেমন্ত)",tag:"improved",yieldLow:1500,yieldHigh:1600,daysLow:74,daysHigh:85,
 dEn:"Released 1996 from BMA-2140 × BMA-2038. Yield 1,500–1,600 kg/ha, protein 21–24%, yellow-mosaic tolerant; the Kishoreganj haor no-till variety.",
 dBn:"ছাড়া ১৯৯৬, BMA-2140 × BMA-2038 থেকে। ফলন ১,৫০০–১,৬০০ কেজি/হেক্টর, প্রোটিন ২১–২৪%, হলুদ মোজাইক সহনশীল; কিশোরগঞ্জ হাওরের বিনা-চাষের জাত।"},
{name:"BARI Mash-4",bn:"বারি মাষ-৪",tag:"improved",yieldLow:1250,yieldHigh:1440,daysLow:69,daysHigh:75,
 dEn:"Released 2017, Pulses Research Centre, Ishwardi. Yield 1,250–1,440 kg/ha (GAU table).",
 dBn:"ছাড়া ২০১৭, ডাল গবেষণা কেন্দ্র, ঈশ্বরদী। ফলন ১,২৫০–১,৪৪০ কেজি/হেক্টর (জিএইউ টেবিল)।"},
{name:"Binamash-1",bn:"বিনামাষ-১",tag:"improved",yieldLow:1600,yieldHigh:1600,daysLow:69,daysHigh:75,
 dEn:"Released 1994 by BINA, Mymensingh. Yield quoted as a single figure, 1,600 kg/ha (GAU table) — shown as-is, not as a range.",
 dBn:"ছাড়া ১৯৯৪, বিনা, ময়মনসিংহ। ফলন একটিমাত্র সংখ্যায় দেওয়া, ১,৬০০ কেজি/হেক্টর (জিএইউ টেবিল) — পরিসর বানানো হয়নি।"},
{name:"Binamash-2",bn:"বিনামাষ-২",tag:"improved",yieldLow:1410,yieldHigh:1560,daysLow:70,daysHigh:76,
 dEn:"Gamma-irradiated mutant variety. In 2021–22 kharif-II trials at four locations it yielded 1.41–1.56 t/ha, above BARI Mash-3 at every location, maturing in about 73 days (Bangladesh J. Nuclear Agric. 2023).",
 dBn:"গামা-রশ্মি মিউট্যান্ট জাত। ২০২১–২২ খরিফ-২-তে চার স্থানের পরীক্ষায় ফলন ১.৪১–১.৫৬ টন/হেক্টর, প্রতিটি স্থানে বারি মাষ-৩-এর বেশি, পরিপক্বতা প্রায় ৭৩ দিন (বাংলাদেশ জে. নিউক্লিয়ার অ্যাগ্রিক. ২০২৩)।"},
{name:"Munshiganj Local",bn:"মুন্সীগঞ্জ লোকাল",tag:"traditional",yieldLow:714,yieldHigh:714,daysLow:80,daysHigh:120,
 dEn:"Traditional local type used in the Sher-e-Bangla spacing trial. No variety yield published there, so the planner uses Banglapedia's older national average 714 kg/ha, labelled as such.",
 dBn:"শেরেবাংলা দূরত্ব-পরীক্ষায় ব্যবহৃত ঐতিহ্যবাহী লোকাল জাত। সেখানে জাতের ফলন প্রকাশিত হয়নি, তাই পরিকল্পনায় বাংলাপিডিয়ার পুরনো জাতীয় গড় ৭১৪ কেজি/হেক্টর ব্যবহার করা হয়েছে, লেবেলসহ।"},
{name:"Northern char local",bn:"উত্তরের চর লোকাল",tag:"traditional",yieldLow:714,yieldHigh:714,daysLow:80,daysHigh:120,
 dEn:"Local types of the northern char areas, where kalai dal and kalai roti (mashkalai + rice flour) are popular. Planner figure is Banglapedia's older national average 714 kg/ha, labelled as such.",
 dBn:"উত্তরের চর এলাকার লোকাল জাত, যেখানে কালাই ডাল ও কালাই রুটি (মাষকলাই + চালের আটা) জনপ্রিয়। পরিকল্পনার সংখ্যা বাংলাপিডিয়ার পুরনো জাতীয় গড় ৭১৪ কেজি/হেক্টর, লেবেলসহ।"}];
const QUIZ=[
{qEn:"Mashkalai's scientific name?",qBn:"মাষকলাইয়ের বৈজ্ঞানিক নাম?",oEn:["Vigna mungo","Vigna radiata","Lens culinaris"],oBn:["Vigna mungo","Vigna radiata","Lens culinaris"],a:0},
{qEn:"BARI Mash-3 is also called…",qBn:"বারি মাষ-৩-এর আরেক নাম…",oEn:["Hemanta","Pantha","Sharat"],oBn:["হেমন্ত","পান্থা","শরৎ"],a:0},
{qEn:"Kharif-II sowing window (BBS calendar)?",qBn:"খরিফ-২ বপনের সময় (বিবিএস পঞ্জি)?",oEn:["Mid-August to mid-September","January","May"],oBn:["আগস্টের মাঝামাঝি থেকে সেপ্টেম্বরের মাঝামাঝি","জানুয়ারি","মে"],a:0},
{qEn:"Seed rate for mashkalai?",qBn:"মাষকলাইয়ের বীজের হার?",oEn:["35–40 kg/ha","5 kg/ha","100 kg/ha"],oBn:["৩৫–৪০ কেজি/হেক্টর","৫ কেজি/হেক্টর","১০০ কেজি/হেক্টর"],a:0},
{qEn:"Kumro bori ratio (Naogaon report)?",qBn:"কুমড়ো বড়ির অনুপাত (নওগাঁ প্রতিবেদন)?",oEn:["5 kg ash gourd : 2 kg black gram","1 kg : 1 kg","2 kg ash gourd : 5 kg black gram"],oBn:["৫ কেজি চাল কুমড়ো : ২ কেজি মাষকলাই","১ কেজি : ১ কেজি","২ কেজি চাল কুমড়ো : ৫ কেজি মাষকলাই"],a:0},
{qEn:"Bori batter is ready when a drop…",qBn:"বড়ির ব্যাটার তৈরি বোঝা যায় যখন ফোঁটা…",oEn:["Floats on water","Sinks at once","Turns black"],oBn:["পানিতে ভাসে","সঙ্গে সঙ্গে ডুবে যায়","কালো হয়ে যায়"],a:0},
{qEn:"Protein per 100 g raw seed (USDA FDC 174259)?",qBn:"প্রতি ১০০ গ্রাম কাঁচা বীজে প্রোটিন (ইউএসডিএ FDC 174259)?",oEn:["25.2 g","5 g","50 g"],oBn:["২৫.২ গ্রাম","৫ গ্রাম","৫০ গ্রাম"],a:0},
{qEn:"Where was no-till BARI Mash-3 reported in 2024?",qBn:"২০২৪-এ বিনা চাষে বারি মাষ-৩ কোথায় জানানো হয়?",oEn:["Balikhola haor, Kishoreganj","Cox's Bazar beach","Dhaka rooftop"],oBn:["বালিখোলা হাওর, কিশোরগঞ্জ","কক্সবাজার সৈকত","ঢাকার ছাদ"],a:0}];
const NUTRI={kcal:341,protein:25.2,fiber:18.3,carb:59,fat:1.64,iron:7.57};
const UNITS={decimal:0.00404686,bigha:0.133546,acre:0.404686,hectare:1};
const r1=x=>Math.round(x*10)/10, r0=x=>Math.round(x);
function nutrition(grams){if(!Number.isFinite(grams)||grams<=0||grams>5000)return{error:"grams"};
 const f=grams/100;return{kcal:r0(NUTRI.kcal*f),protein:r1(NUTRI.protein*f),fiber:r1(NUTRI.fiber*f),carb:r1(NUTRI.carb*f),fat:r1(NUTRI.fat*f),iron:r1(NUTRI.iron*f)};}
function parseDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))return null;const d=new Date(s+"T00:00:00Z");return isNaN(d)?null:d;}
const iso=d=>d.toISOString().slice(0,10);
function seasonOf(dateStr){const d=parseDate(dateStr);if(!d)return{error:"date"};
 const md=(d.getUTCMonth()+1)*100+d.getUTCDate();
 const kharif2=md>=815&&md<=915, kharif1=md>=220&&md<=315;
 return{kharif1,kharif2,inSeason:kharif1||kharif2};}
function planner(area,unit,varietyIdx,dateStr){
 if(!Number.isFinite(area)||area<=0||area>100000)return{error:"area"};
 if(!(unit in UNITS))return{error:"unit"};
 const v=VARIETIES[varietyIdx];if(!v)return{error:"variety"};
 const d=parseDate(dateStr);if(!d)return{error:"date"};
 const ha=area*UNITS[unit];
 return{ha:Math.round(ha*10000)/10000,
  seedLowKg:r1(35*ha),seedHighKg:r1(40*ha),
  yieldLowKg:r0(v.yieldLow*ha),yieldHighKg:r0(v.yieldHigh*ha),
  nationalKg:r0(714*ha),
  matureStart:iso(new Date(d.getTime()+v.daysLow*864e5)),
  matureEnd:iso(new Date(d.getTime()+v.daysHigh*864e5)),
  season:seasonOf(dateStr)};}
function boriCalc(dalKg){if(!Number.isFinite(dalKg)||dalKg<=0||dalKg>1000)return{error:"dal"};
 return{dalKg:r1(dalKg),gourdKg:r1(dalKg*2.5),totalKg:r1(dalKg*3.5)};}
function validateLog(e,todayStr){
 if(!e||!String(e.place||"").trim())return{error:"place"};
 if(!parseDate(e.date))return{error:"date"};
 if(e.date>todayStr)return{error:"future"};
 if(!Number.isFinite(e.kg)||e.kg<=0||e.kg>1000000)return{error:"kg"};
 return{ok:true};}
const BN="০১২৩৪৫৬৭৮৯";
const bnDigits=s=>String(s).replace(/[0-9]/g,c=>BN[+c]);
if(typeof module!=="undefined")module.exports={FACTS,VARIETIES,QUIZ,NUTRI,UNITS,nutrition,seasonOf,planner,boriCalc,validateLog,bnDigits};
