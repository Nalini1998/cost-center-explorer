const db=require("../data/sources.json");
function norm(v){return String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
function status(s,d){
 if(s.effectiveDate&&s.effectiveDate>d)return "UPCOMING";
 if(s.endDate&&s.endDate<d)return "SUPERSEDED";
 if(["Consolidated text","Reference portal"].includes(s.instrumentType)||s.currentStatus==="reference")return "REFERENCE";
 if(s.currentStatus==="partially_amended")return "PARTIALLY AMENDED";
 if(s.currentStatus==="status_not_verified")return "STATUS NOT VERIFIED";
 if(s.currentStatus==="superseded"&&!s.endDate)return "SUPERSEDED";
 return s.effectiveDate?"IN FORCE":"STATUS NOT INDEXED";
}
function retrieve(q,d){
 const terms=norm(q).split(/[^a-z0-9/]+/).filter(x=>x.length>2);
 const ranked=db.sources.map(s=>{
  const text=norm([s.title,s.englishTitle,s.actNumber,s.statusNote,...(s.topics||[]),...(s.facts||[]),...(s.amends||[]),...(s.amendmentReferences||[]).map(x=>x.actNumber)].join(" "));
  let score=terms.reduce((n,t)=>n+(text.includes(t)?2:0),0);
  if(/2027|minimum wage|regional minimum|luong toi thieu/.test(norm(q))&&/293\/2025|399\/2026/.test(s.actNumber))score+=7;
  if(/social insurance|bao hiem xa hoi|\bsi\b/.test(norm(q))&&/41\/2024|53\/2026|158\/2025/.test(s.actNumber))score+=6;
  if(/pit|personal income tax|thu nhap ca nhan|tax/.test(norm(q))&&/109\/2025|09\/2026|112\/VBHN|253\/2026|87\/2026/.test(s.actNumber))score+=5;
  if(s.effectiveDate&&s.effectiveDate>d)score+=1;
  if(s.endDate&&s.endDate<d)score-=1;
  return {s,score};
 }).sort((a,b)=>b.score-a.score);
 const selected=ranked.filter(x=>x.score>0).slice(0,8).map(x=>x.s);
 return selected.length?selected:db.sources.slice(0,5);
}
function checklistFor(q){
 const n=norm(q),a=[];
 if(/minimum wage|regional minimum|luong toi thieu/.test(n))a.push(
 "Confirm the employer's operating location against the official locality appendix to Decree 399/2026/NĐ-CP.",
 "Compare the correct monthly/hourly wage basis with the statutory floor applicable to the worksite and effective date.",
 "Review contracts, collective agreements, wage scales and payroll parameters for potentially affected terms.",
 "Check daily, weekly, hourly and output-based conversion rules in the full Decree; this MVP does not calculate conversions.",
 "Record source version, effective date, reviewer and approval before changing policies or payroll settings."
 );
 if(/social insurance|bao hiem xa hoi|\bsi\b/.test(n))a.push(
 "Check worker category and compulsory-SI eligibility under Law 41/2024/QH15, Decree 158/2025/NĐ-CP and applicable amendments.",
 "Treat Law 53/2026/QH16 as upcoming before 1 March 2027; verify its signed text and implementing guidance for affected cases.",
 "Verify the contribution base, ceilings, rates, nationality and any reduced-rate eligibility before recalculation.",
 "Prepare synthetic tests for joiners, leavers and leave/sickness cases where relevant."
 );
 if(/pit|personal income tax|thu nhap ca nhan|tax|withhold/.test(n))a.push(
 "Confirm tax period, residency, income category and payment date.",
 "Review Law 109/2025/QH15 with Law 09/2026/QH16, Consolidated Text 112/VBHN-VPQH, Decree 253/2026/NĐ-CP and Circular 87/2026/TT-BTC.",
 "Validate deductions, taxable benefits, insurance deductions and withholding method against full official texts.",
 "Run synthetic tests across income bands and dependant counts, then reconcile the payroll result."
 );
 if(!a.length)a.push("Identify the exact legal instrument and provision; verify its effective date, amendment history, implementing guidance and current official text. Record unresolved gaps and obtain HR/Payroll or Legal review before applying any interpretation.");
 return a;
}
module.exports=async(req,res)=>{
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Method not allowed"});}
 let body=req.body||{};if(typeof body==="string"){try{body=JSON.parse(body);}catch{return res.status(400).json({error:"Invalid JSON"});}}
 const question=String(body.question||"").trim();
 const asOfDate=/^\d{4}-\d{2}-\d{2}$/.test(String(body.asOfDate||""))?String(body.asOfDate):db.asOfDate||"2026-12-20";
 const language=body.language==="en"?"English":"Vietnamese";
 if(!question||question.length>2000)return res.status(400).json({error:"Enter a question of up to 2,000 characters."});
 const selected=retrieve(question,asOfDate),records=selected.map((s,i)=>({
  citation:i+1,id:s.id,title:s.title,englishTitle:s.englishTitle||null,actNumber:s.actNumber,instrumentType:s.instrumentType,
  issuedDate:s.issuedDate,effectiveDate:s.effectiveDate,endDate:s.endDate,status:status(s,asOfDate),
  statusNote:s.statusNote,englishStatusNote:s.englishStatusNote||null,amends:s.amends||[],amendmentReferences:s.amendmentReferences||[],
  facts:s.facts,englishFacts:s.englishFacts||[],fullTextImported:!!s.fullTextImported,officialSources:s.officialSources||[]
 }));
 const checklist=checklistFor(question),model=process.env.GEMINI_MODEL||"gemini-2.5-flash";
 const token=process.env.GEMINI_API_KEY;
 if(!token)return res.status(200).json({aiAvailable:false,asOfDate,model,
  answer:"Gemini API key is not configured on Vercel. Source records and a verification checklist are available, but no AI legal interpretation was generated.",
  sources:records,checklist,reviewRequired:true,payrollWriteEnabled:false});
 const system=[
 "You are Vietnam Labour Law Copilot for HR, Payroll and C&B research.",
 "Use ONLY supplied official source records and selected verified facts; never use outside knowledge. Prefer Government legal text and cross-check with Thu Vien Phap Luat links where supplied.",
 "Never invent article numbers, clauses, legal wording, rates, thresholds or effective dates.",
 "Compute legal status against the supplied as-of date. Never apply a future-effective instrument early.",
 "Keep official legal instrument titles and source quotations in their original language when quoting them. For an English answer, use the supplied englishTitle and English summaries for readable display; identify them as English renderings, not official translations unless an English source link is explicitly provided. Distinguish underlying instruments, consolidated texts and implementing instruments.",
 "When fullTextImported is false, state that article-level conclusions require checking the complete signed text.",
 "For amendment comparisons, state only differences supported by supplied facts; otherwise list the chain and say detailed clause comparison is not supported.",
 "Cite material statements with [1], [2] matching retrieved record numbers. Provide Government and Thu Vien Phap Luat links when available.",
 "Answer strictly in "+language+". Structure: conclusion; applicable date/status; HR/payroll impact; citations; gaps; verification checklist.",
 "Research support only, not legal advice. Never instruct any system to change payroll or employee records."
 ].join(" ");
 const user="AS-OF DATE: "+asOfDate+"\nQUESTION: "+question+"\nOFFICIAL RECORDS:\n"+JSON.stringify(records,null,2)+"\nDRAFT CHECKLIST:\n"+JSON.stringify(checklist,null,2)+"\nDo not infer missing statutory detail.";
 try{
  const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(model)+":generateContent?key="+encodeURIComponent(token),{
   method:"POST",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:user}]}],generationConfig:{temperature:0.1,maxOutputTokens:1700}})
  });
  if(!response.ok){const detail=await response.text();console.error("Gemini API error",response.status,detail.slice(0,500));return res.status(200).json({aiAvailable:false,asOfDate,model,
   answer:"Gemini API request failed (HTTP "+response.status+"). No AI legal interpretation was generated. Check the Vercel GEMINI_API_KEY configuration and Gemini API quota.",
   sources:records,checklist,reviewRequired:true,payrollWriteEnabled:false});}
  const result=await response.json(),answer=result.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\n").trim();
  if(!answer)return res.status(502).json({error:"Gemini returned an empty answer.",asOfDate,sources:records,checklist});
  return res.status(200).json({aiAvailable:true,answer,asOfDate,model,
   sources:records.map(r=>({citation:r.citation,title:r.title,englishTitle:r.englishTitle,actNumber:r.actNumber,status:r.status,statusNote:r.statusNote,englishStatusNote:r.englishStatusNote,fullTextImported:r.fullTextImported,officialSources:r.officialSources})),
   checklist,reviewRequired:true,payrollWriteEnabled:false});
 }catch(error){console.error("Copilot request failed:",error?.message);return res.status(500).json({error:"Unable to process request. Please retry.",asOfDate,sources:records,checklist});}
};