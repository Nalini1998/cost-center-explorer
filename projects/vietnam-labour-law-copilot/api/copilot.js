const db = require("../data/sources.json");

function norm(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function retrieve(question, asOf) {
  const terms = norm(question).split(/[^a-z0-9/]+/).filter((x) => x.length > 2);
  const ranked = db.sources.map((s) => {
    const text = norm([s.title,s.actNumber,s.statusNote,...(s.topics||[]),...(s.facts||[])].join(" "));
    let score = terms.reduce((n,t) => n + (text.includes(t) ? 2 : 0), 0);
    if (/2027|minimum wage|luong toi thieu/.test(norm(question)) && /399\/2026|293\/2025/.test(s.actNumber)) score += 6;
    if (s.effectiveDate && s.effectiveDate > asOf) score += 1;
    if (s.endDate && s.endDate < asOf) score -= 2;
    return {s,score};
  }).sort((a,b) => b.score-a.score);
  const out = ranked.filter(x => x.score > 0).slice(0,6).map(x => x.s);
  return out.length ? out : db.sources.slice(0,4);
}
module.exports = async (req,res) => {
  if (req.method !== "POST") { res.setHeader("Allow","POST"); return res.status(405).json({error:"Method not allowed"}); }
  const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  const question = String(body.question || "").trim();
  const asOf = /^\d{4}-\d{2}-\d{2}$/.test(String(body.asOfDate||"")) ? body.asOfDate : "2026-12-20";
  if (!question || question.length > 2000) return res.status(400).json({error:"Enter a question (maximum 2,000 characters)."});
  const sources = retrieve(question,asOf);
  const token = process.env.VERCEL_OIDC_TOKEN || process.env.AI_GATEWAY_API_KEY;
  if (!token) return res.status(503).json({error:"AI Gateway authentication is not configured. The source register remains available."});
  const model = process.env.AI_GATEWAY_MODEL || "anthropic/claude-sonnet-5.5";
  const system = "You are Vietnam Labour Law Copilot for HR, Payroll and C&B. Only use the supplied facts and source metadata. Never invent article numbers, rates or legal wording. If full text or an implementing instrument is missing, say so and link to official sources. Respect the as-of date; distinguish future-effective and superseded instruments. Answer in the user's language. Cite material points as [1], [2]. Structure: conclusion; applicability date; HR/payroll impact; verification required. This is research support, not legal advice.";
  const user = "AS-OF DATE: "+asOf+"\nQUESTION: "+question+"\nRETRIEVED RECORDS:\n"+JSON.stringify(sources.map((s,i)=>({citation:i+1,actNumber:s.actNumber,title:s.title,effectiveDate:s.effectiveDate,endDate:s.endDate,statusNote:s.statusNote,facts:s.facts,fullTextImported:s.fullTextImported,officialSources:s.officialSources})),null,2)+"\nDo not infer missing statutory detail.";
  try {
    const response = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions",{
      method:"POST",
      headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json"},
      body:JSON.stringify({model,messages:[{role:"system",content:system},{role:"user",content:user}],temperature:0.1,max_tokens:1300})
    });
    if (!response.ok) return res.status(503).json({error:response.status===402?"AI Gateway credits or budget are unavailable.":response.status===401?"Vercel OIDC authentication was rejected.":"AI provider request failed (HTTP "+response.status+")."});
    const result = await response.json();
    const answer = result.choices && result.choices[0] && result.choices[0].message && result.choices[0].message.content;
    if (!answer) return res.status(502).json({error:"The AI provider returned an empty answer."});
    return res.status(200).json({answer,asOfDate:asOf,model,sources:sources.map((s,i)=>({citation:i+1,actNumber:s.actNumber,officialSources:s.officialSources}))});
  } catch (e) {
    console.error("Copilot request failed:",e && e.message);
    return res.status(500).json({error:"Unable to process request. Please retry."});
  }
};
