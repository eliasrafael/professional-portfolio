"use strict";
function summarize(rows) {
  const unique=new Map(); let rejected=0,duplicates=0;
  for(const row of rows){
    if(!row||!["paid","organic"].includes(row.channel)||typeof row.entity!=="string"||!row.entity.trim()||typeof row.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(row.date)||Number.isNaN(Date.parse(row.date))||new Date(row.date).toISOString().slice(0,10)!==row.date){rejected++;continue;}
    const keys=row.channel==="paid"?["impressions","clicks","spendCents","leads"]:["impressions","engagements","posts"];
    if(!keys.every(k=>Number.isSafeInteger(row[k])&&row[k]>=0)||(row.channel==="organic"&&row.target!==null&&(!Number.isSafeInteger(row.target)||row.target<0))){rejected++;continue;}
    const key=JSON.stringify([row.channel,row.date,row.entity]);
    const normalized={channel:row.channel,date:row.date,entity:row.entity,...Object.fromEntries(keys.map(k=>[k,row[k]])),...(row.channel==="organic"?{target:row.target}:{})};
    if(unique.has(key)){if(JSON.stringify(unique.get(key))!==JSON.stringify(normalized))throw new Error("Conflicting records: "+key);duplicates++;continue;}
    unique.set(key,normalized);
  }
  const paid={impressions:0,clicks:0,spendCents:0,leads:0},organic={impressions:0,engagements:0,posts:0,missingTargets:0,zeroTargets:0,targetTotal:0,eligibleEngagements:0};
  for(const r of unique.values()){
    const out=r.channel==="paid"?paid:organic;
    for(const k of (r.channel==="paid"?["impressions","clicks","spendCents","leads"]:["impressions","engagements","posts"]))out[k]+=r[k];
    if(r.channel==="organic"){if(r.target===null)organic.missingTargets++;else if(r.target===0)organic.zeroTargets++;else{organic.targetTotal+=r.target;organic.eligibleEngagements+=r.engagements;}}
  }
  const ratio=(n,d)=>d===0?null:n/d;
  return {accepted:unique.size,duplicates,rejected,paid:{...paid,ctr:ratio(paid.clicks,paid.impressions),cpc:ratio(paid.spendCents/100,paid.clicks),cpl:ratio(paid.spendCents/100,paid.leads),cpm:ratio(paid.spendCents*10,paid.impressions)},organic:{...organic,engagementRate:ratio(organic.engagements,organic.impressions),targetAttainment:ratio(organic.eligibleEngagements,organic.targetTotal)}};
}
if (typeof module !== "undefined" && module.exports) module.exports = {summarize};
