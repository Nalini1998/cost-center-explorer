const $=id=>document.getElementById(id);
let records=[];
const defaultFrom="2021-12-20",defaultTo="2026-12-20";
const normalize=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function statusFor(r,asOf){
 const s=r.currentStatus;
 if(r.effectiveDate&&r.effectiveDate>asOf)return["Sắp có hiệu lực","upcoming"];
 if(r.endDate&&r.endDate<asOf)return["Hết hiệu lực","superseded"];
 if(["Consolidated text","Reference portal"].includes(r.instrumentType)||s==="reference")return["Văn bản hợp nhất / tham chiếu","reference"];
 if(s==="partially_amended")return["Đã sửa đổi / cần đối chiếu","reference"];
 if(s==="status_not_verified")return["Chưa xác minh tình trạng","reference"];
 if(s==="superseded"&&!r.endDate)return["Hết hiệu lực","superseded"];
 if(!r.effectiveDate)return["Chưa xác minh ngày hiệu lực","reference"];
 return["Còn hiệu lực theo ngày tra cứu",""];
}
function add(tag,value,parent){const e=document.createElement(tag);e.textContent=value;parent.appendChild(e);return e;}
function sourceLabel(source){
 const label=typeof source==="string"?source:String(source?.label||"");
 if(window.appLanguage()==="en"){
  if(source&&typeof source==="object"&&source.englishLabel)return source.englishLabel;
  if(/^Chính phủ:/i.test(label))return "Government legal database — Vietnamese original";
  if(/^Thư viện pháp luật:/i.test(label))return "Law Library — Vietnamese legal text/reference";
  if(/^Công báo điện tử/i.test(label))return "Official Gazette — Vietnamese legal text";
  return label;
 }
 return label.replace(/^Chính phủ:/i,t("Chính phủ:")).replace(/^Thư viện pháp luật:/i,t("Thư viện pháp luật:"));
}
function render(){
 const q=normalize($("search").value),kind=$("docType").value,from=window.dateToISO($("fromDate"))||defaultFrom,to=window.dateToISO($("toDate"))||defaultTo,foundation=$("showFoundation").checked,asOf=to;
 const filtered=records.filter(r=>{
  if(!foundation&&r.withinFiveYearWindow===false)return false;
  if(kind&&r.instrumentType!==kind)return false;
  if(r.withinFiveYearWindow!==false&&r.issuedDate&&(r.issuedDate<from||r.issuedDate>to))return false;
  if(r.withinFiveYearWindow===false&&!foundation)return false;
  const text=normalize([r.title,r.actNumber,r.statusNote,...(r.topics||[]),...(r.facts||[])].join(" "));
  return !q||text.includes(q);
 }).sort((a,b)=>(b.issuedDate||"").localeCompare(a.issuedDate||""));
 $("sourceCount").textContent=window.appCountLabel(filtered.length);
 $("sources").replaceChildren();
 if(window.appLanguage()==="en")add("p","English titles and summaries are provided for reference. Linked legal documents are Vietnamese originals unless a link is explicitly identified as an English translation.",$("sources")).className="meta";
 for(const r of filtered){
  const card=document.createElement("article");card.className="source-card";
  const label=statusFor(r,asOf);const badge=add("span",t(label[0]),card);badge.className="status "+label[1];
  add("h3",window.appLanguage()==="en"?(r.englishTitle||"English title not available"):r.title,card);
  add("div",(r.actNumber||"")+" · "+(r.issuedDate?formatISODate(r.issuedDate):t("Chưa rõ ngày ban hành"))+(r.effectiveDate?" · "+t("Hiệu lực ")+formatISODate(r.effectiveDate):""),card).className="meta";
  add("div",window.appLanguage()==="en"?(r.englishStatusNote||"English summary not available. See the Vietnamese original source."): (r.statusNote||""),card).className="meta";
  for(const s of (r.officialSources||[])){const a=add("a",sourceLabel(s),card);a.href=s.url;a.target="_blank";a.rel="noopener noreferrer";}
  if((r.facts||[]).length||r.amendmentReferences?.length||r.fullTextImported===false){
   const d=document.createElement("details"),summary=add("summary",t("Chi tiết"),d);const ul=document.createElement("ul");
   for(const f of (window.appLanguage()==="en"?(r.englishFacts||[]):(r.facts||[])))add("li",f,ul);d.appendChild(ul);
   if(r.amendmentReferences?.length)add("p",t("Liên quan: ")+r.amendmentReferences.map(x=>x.actNumber+(x.effectiveDate?" ("+formatISODate(x.effectiveDate)+")":"")).join("; "),d);
   if(r.fullTextImported===false)add("p",t("Chưa nạp toàn văn trong thư viện; mở nguồn gốc để kiểm tra điều khoản."),d);
   card.appendChild(d);
  }
  $("sources").appendChild(card);
 }
}

window.addEventListener("app:languagechange",render);
async function loadLegalSources(){
 const host=$("sources");
 try{
  host.textContent="Loading legal documents...";
  const response=await fetch("./data/sources.json",{cache:"no-store"});
  if(!response.ok)throw new Error("Legal source data HTTP "+response.status);
  const data=await response.json();
  if(!Array.isArray(data.sources))throw new Error("Legal source data has no sources array");
  records=data.sources;
  render();
 }catch(error){
  console.error("Legal Library load failed:",error);
  host.replaceChildren();
  add("p","Could not load legal source data. Please reload the page.",host);
  add("p",String(error.message||error),host).className="meta";
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",loadLegalSources);
else loadLegalSources();
