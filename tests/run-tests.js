"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":`got ${JSON.stringify(a)} want ${JSON.stringify(b)}`);};
const ok=(n,v)=>eq(n,!!v,true);
// data integrity
eq("8 facts",C.FACTS.length,8);
ok("facts bilingual+sourced",C.FACTS.every(f=>f.tEn&&f.tBn&&f.bEn&&f.bBn&&f.src));
eq("8 varieties",C.VARIETIES.length,8);
ok("variety fields",C.VARIETIES.every(v=>v.name&&v.bn&&v.dEn&&v.dBn&&v.yieldLow<=v.yieldHigh&&v.daysLow<=v.daysHigh));
eq("2 traditional",C.VARIETIES.filter(v=>v.tag==="traditional").length,2);
eq("6 improved",C.VARIETIES.filter(v=>v.tag==="improved").length,6);
eq("Mash-3 yield",[C.VARIETIES[2].yieldLow,C.VARIETIES[2].yieldHigh],[1500,1600]);
eq("8 quiz",C.QUIZ.length,8);
ok("quiz answers in range",C.QUIZ.every(q=>q.a>=0&&q.a<3&&q.oEn.length===3&&q.oBn.length===3));
// nutrition hand-verified (USDA FDC 174259 per 100g: 341 kcal, 25.2 protein, 18.3 fibre, 59 carb, 1.64 fat, 7.57 iron)
const n=C.nutrition(100);
eq("100g kcal",n.kcal,341);eq("100g protein",n.protein,25.2);
eq("100g fiber",n.fiber,18.3);eq("100g carb",n.carb,59);eq("100g iron",n.iron,7.6);
eq("200g kcal",C.nutrition(200).kcal,682);
eq("200g protein",C.nutrition(200).protein,50.4);
eq("50g kcal",C.nutrition(50).kcal,171);
eq("0g error",C.nutrition(0).error,"grams");
eq("neg error",C.nutrition(-5).error,"grams");
eq("huge error",C.nutrition(99999).error,"grams");
eq("NaN error",C.nutrition(NaN).error,"grams");
// planner hand-verified: 1 acre BARI Mash-3 (1500-1600 kg/ha, 74-85d) sown 2026-08-20
// ha=0.404686; seed 35-40 kg/ha -> 14.2-16.2; yield 607-647; national 714*ha=289
const p=C.planner(1,"acre",2,"2026-08-20");
eq("1 acre ha",p.ha,0.4047);
eq("seed range",[p.seedLowKg,p.seedHighKg],[14.2,16.2]);
eq("yield range kg",[p.yieldLowKg,p.yieldHighKg],[607,647]);
eq("national kg",p.nationalKg,289);
eq("maturity",[p.matureStart,p.matureEnd],["2026-11-02","2026-11-13"]);
eq("kharif2",p.season.kharif2,true);
// 10 bigha BARI Mash-1 kharif-I: ha=1.33546; seed 46.7-53.4; yield 1870-2003; national 954
const p2=C.planner(10,"bigha",0,"2026-02-25");
eq("10 bigha ha",p2.ha,1.3355);
eq("10 bigha seed",[p2.seedLowKg,p2.seedHighKg],[46.7,53.4]);
eq("10 bigha yield",[p2.yieldLowKg,p2.yieldHighKg],[1870,2003]);
eq("10 bigha national",p2.nationalKg,954);
eq("10 bigha maturity",[p2.matureStart,p2.matureEnd],["2026-05-05","2026-05-11"]);
eq("kharif1",p2.season.kharif1,true);
eq("bad area",C.planner(0,"acre",2,"2026-08-20").error,"area");
eq("bad unit",C.planner(1,"kantha",2,"2026-08-20").error,"unit");
eq("bad variety",C.planner(1,"acre",99,"2026-08-20").error,"variety");
eq("bad date",C.planner(1,"acre",2,"20/08/2026").error,"date");
// seasons
eq("kharif2 mid-Sep edge",C.seasonOf("2026-09-15").kharif2,true);
eq("late Sep off",C.seasonOf("2026-09-16").inSeason,false);
eq("Dec off-season",C.seasonOf("2026-12-25").inSeason,false);
eq("season bad date",C.seasonOf("nope").error,"date");
// bori ratio 5:2 hand-verified
eq("bori 2kg dal",C.boriCalc(2),{dalKg:2,gourdKg:5,totalKg:7});
eq("bori 0.4kg dal",C.boriCalc(0.4),{dalKg:0.4,gourdKg:1,totalKg:1.4});
eq("bori bad",C.boriCalc(0).error,"dal");
eq("bori NaN",C.boriCalc(NaN).error,"dal");
// log validation
eq("log ok",C.validateLog({place:"Kushtia",date:"2026-11-20",kg:120},"2026-12-27").ok,true);
eq("log future",C.validateLog({place:"Kushtia",date:"2999-01-01",kg:5},"2026-12-27").error,"future");
eq("log no place",C.validateLog({place:" ",date:"2026-11-20",kg:5},"2026-12-27").error,"place");
eq("log bad kg",C.validateLog({place:"Kushtia",date:"2026-11-20",kg:-1},"2026-12-27").error,"kg");
eq("bn digits",C.bnDigits("714"),"৭১৪");
console.log(`UNIT ${pass}/${pass+fail}`);
process.exit(fail?1:0);
