const sources=require("../data/sources.json");
const wage={
 "2026":{instrument:"293/2025/NĐ-CP",effectiveDate:"2026-01-01",I:{monthly:5310000,hourly:25500},II:{monthly:4730000,hourly:22700},III:{monthly:4140000,hourly:20000},IV:{monthly:3700000,hourly:17800}},
 "2027":{instrument:"399/2026/NĐ-CP",effectiveDate:"2027-01-01",I:{monthly:5700000,hourly:27400},II:{monthly:5080000,hourly:24400},III:{monthly:4450000,hourly:21400},IV:{monthly:4040000,hourly:19400}}
};
function urlFor(n){const s=sources.sources.find(x=>x.actNumber===n);return s?.officialSources?.[0]?.url||"";}
module.exports=async(req,res)=>{
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Method not allowed"});}
 let b=req.body||{};if(typeof b==="string"){try{b=JSON.parse(b);}catch{return res.status(400).json({error:"Invalid JSON"});}}
 const language=b.language==="en"?"English":"Vietnamese";
 const region=String(b.region||"").toUpperCase();if(!["I","II","III","IV"].includes(region))return res.status(400).json({error:"Choose Region I, II, III or IV."});
 const asOfDate=/^\d{4}-\d{2}-\d{2}$/.test(String(b.asOfDate||""))?String(b.asOfDate):"2026-12-20";
 const year=asOfDate>="2027-01-01"?"2027":"2026",cur=wage["2026"][region],next=wage["2027"][region],selected=wage[year][region];
 const input=Number(b.illustrativeMonthlyWage),illustrative=Number.isFinite(input)&&input>0?input:null;
 const checklist=[
  "Confirm the employer's actual operating location against the official locality appendix to Decree 399/2026/NĐ-CP. Region selection is user-supplied, not inferred from a city name.",
  "Identify the relevant wage basis and compare the correct monthly/hourly statutory floor with contracts, wage scales and collective agreements.",
  "Review labour contracts, collective agreements, wage scales and internal regulations; preserve any more favourable lawful terms unless the parties validly agree otherwise.",
  "Do not remove or reduce overtime, night-work, in-kind meal or other statutory pay benefits when implementing the new minimum wage. Confirm applicable premium rules in the full Decree.",
  "Determine employee-level impact separately using approved internal data outside this demo.",
  "Check daily, weekly, hourly and output-based wage conversion rules in the full signed Decree; this prototype does not calculate conversions.",
  "Assess related SI, HI, UI, overtime and benefit calculations separately where their bases may be affected; this tool does not calculate those amounts.",
  "Run synthetic payroll tests, reconcile results and record source version, effective date, reviewer and HR/Finance/Legal approval before any live change."
 ];
 const result={
  agent:"Payroll Change Impact Agent",status:"DRAFT_REQUIRES_HUMAN_REVIEW",mode:"synthetic_demo_only",asOfDate,
  applicability:{instrument:wage[year].instrument,effectiveDate:wage[year].effectiveDate,legalStatus:year==="2027"?"IN FORCE":"2026 RULES APPLY; 2027 RULE IS UPCOMING"},
  selectedRegion:{region,monthly:selected.monthly,hourly:selected.hourly},
  comparison:{monthly2026:cur.monthly,monthly2027:next.monthly,monthlyChange:next.monthly-cur.monthly,hourly2026:cur.hourly,hourly2027:next.hourly,hourlyChange:next.hourly-cur.hourly},
  illustrativeComparison:illustrative?{inputMonthlyWage:illustrative,gap:Math.max(0,selected.monthly-illustrative),aboveFloorBy:Math.max(0,illustrative-selected.monthly),note:"Illustrative arithmetic only; not a legal compliance determination. Verify the correct wage basis and the full Decree."}:null,
  checklist,sources:[
   {actNumber:"293/2025/NĐ-CP",url:urlFor("293/2025/NĐ-CP")},
   {actNumber:"399/2026/NĐ-CP",url:urlFor("399/2026/NĐ-CP")},
   {title:"Government News — locality appendix",url:"https://xaydungchinhsach.chinhphu.vn/danh-muc-dia-ban-ap-dung-muc-luong-toi-thieu-tu-01-01-2027-119261103153601628.htm"}
  ],reviewRequired:true,payrollWriteEnabled:false,humanApproval:{required:true,approvalRecorded:false,approverName:null,systemAction:"NONE"}
 };
 const token=process.env.VERCEL_OIDC_TOKEN||process.env.AI_GATEWAY_API_KEY,model=process.env.AI_GATEWAY_MODEL||"anthropic/claude-sonnet-5.5";
 if(token){try{
  const response=await fetch("https://ai-gateway.vercel.sh/v1/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({model,temperature:.1,max_tokens:950,messages:[
   {role:"system",content:"You are a Vietnam HR/Payroll change impact reviewer. Answer strictly in "+language+". Format dates as dd-mm-yyyy in Vietnamese or dd-mmm-yy in English. Use only the supplied legal facts and arithmetic. Do not invent rules or article numbers. Explain likely review areas, missing information and test cases. The selected region is user-supplied; never claim locality validation. Do not make employee-level determinations. This is a draft for human approval, not an instruction to change payroll."},
   {role:"user",content:"Prepare a concise draft impact note from this data. State known facts, checks and what must not be actioned yet:\n"+JSON.stringify(result)}
  ]})});
  if(response.ok){const payload=await response.json();result.aiSummary=payload.choices?.[0]?.message?.content||null;result.aiAvailable=!!result.aiSummary;result.model=model;}
  else{result.aiAvailable=false;result.aiNote="AI Gateway unavailable (HTTP "+response.status+"); deterministic comparison and checklist remain available.";}
 }catch(e){result.aiAvailable=false;result.aiNote="AI Gateway request failed; deterministic comparison and checklist remain available.";}
 }else{result.aiAvailable=false;result.aiNote="AI Gateway authentication unavailable; deterministic comparison and checklist remain available.";}
 return res.status(200).json(result);
};