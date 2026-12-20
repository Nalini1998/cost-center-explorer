const $=id=>document.getElementById(id);
let lastPack=null;
const money=n=>new Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND",maximumFractionDigits:0}).format(n||0);
function add(tag,value,parent){const e=document.createElement(tag);e.textContent=value;parent.appendChild(e);return e;}
async function runReview(){
 const date=window.dateToISO($("date"))||"2026-12-20";
 const body={asOfDate:date,region:$("region").value,illustrativeMonthlyWage:$("wage").value?parseMoneyInput($("wage")):null,language:window.appLanguage()};
 $("run").disabled=true;$("run").textContent=t("Building review…");
 try{
  const response=await fetch("/api/payroll-impact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const j=await response.json();if(!response.ok)throw new Error(t(j.error||"Unable to build review pack."));
  lastPack=j;renderPack(j);
 }catch(error){
  $("result").classList.remove("hidden");$("status").textContent=t("Could not generate pack");$("aiNotes").textContent=t(error.message);
 }finally{
  $("run").disabled=false;$("run").textContent=t("Generate review pack");
 }
}
function renderPack(j){
 $("result").classList.remove("hidden");$("status").textContent=t(j.status);$("snapshot").replaceChildren();
 const items=[
  ["Applicable instrument",j.applicability.instrument+" · "+t(j.applicability.legalStatus)],
  ["Monthly minimum",money(j.selectedRegion.monthly)],
  ["Hourly minimum",money(j.selectedRegion.hourly)],
  ["Monthly increase",money(j.comparison.monthlyChange)],
  ["Hourly increase",money(j.comparison.hourlyChange)],
  ["Illustrative wage gap",j.illustrativeComparison?money(j.illustrativeComparison.gap):t("Not provided")]
 ];
 for(const pair of items){const d=document.createElement("div");d.className="stat";add("small",t(pair[0]),d);add("strong",pair[1],d);$("snapshot").appendChild(d);}
 $("checklist").replaceChildren();for(const item of j.checklist)add("li",t(item),$("checklist"));
 $("aiNotes").textContent=j.aiSummary||t(j.aiNote||"AI note not available. Deterministic comparison and checklist are shown; no AI conclusion was generated.");
 $("sources").replaceChildren();for(const source of j.sources){const p=document.createElement("p");const label=source.actNumber||source.title;const a=add("a",label+" ↗",p);a.href=source.url;a.target="_blank";a.rel="noopener noreferrer";$("sources").appendChild(p);}
 $("download").disabled=false;
}
$("run").addEventListener("click",runReview);
$("download").addEventListener("click",()=>{
 if(!lastPack)return;
 const pack={...lastPack,approval:{status:$("approval").value,reviewer:$("reviewer").value.trim()||null,recordedLocallyAt:new Date().toISOString()},payrollWriteEnabled:false};
 const blob=new Blob([JSON.stringify(pack,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="payroll-change-impact-review.json";a.click();URL.revokeObjectURL(a.href);
});
window.addEventListener("app:languagechange",()=>{if(lastPack)runReview();});
