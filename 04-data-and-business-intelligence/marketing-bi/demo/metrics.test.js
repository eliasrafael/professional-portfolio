"use strict";
const {summarize}=require("./metrics.js");
const rows=require("./data.js");
function checks(fn,data) {
 const eq=(name,a,b)=>{if(!Object.is(a,b))throw new Error(name+": "+a+" != "+b);return name;};
 const r=fn(data),empty=fn([]),replay=fn([...data,...data]),names=[];
 names.push(eq("weighted CTR",r.paid.ctr,.025),eq("CPL",r.paid.cpl,5),eq("duplicate ignored",r.duplicates,1),eq("invalid record rejected",r.rejected,1),eq("accepted",r.accepted,5),eq("missing target",r.organic.missingTargets,1),eq("zero target",r.organic.zeroTargets,1),eq("eligible target attainment",r.organic.targetAttainment,1.2),eq("empty denominator",empty.paid.ctr,null),eq("replay stable",replay.paid.spendCents,r.paid.spendCents));
 let conflict=false;try{fn([...data,{...data[0],clicks:41}]);}catch(e){conflict=true;}names.push(eq("conflicting duplicate rejected",conflict,true));
 return names;
}
for(const name of checks(summarize,rows)) console.log("PASS: "+name);
