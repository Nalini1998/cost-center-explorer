const EXPECTED_ADMIN_KEY_SHA256 = "001c41efbe9e37bd018605a4f32c64c15191514ea63f885750737658ab06d67e";
const ALLOWED_ORIGINS = new Set([
  "https://cost-center-explorer-demo.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
]);
const CENTERS: Record<string, { name: string; team: string }> = {
  "DEMO-CC-101": { name: "Engineering Platform", team: "Engineering" },
  "DEMO-CC-102": { name: "Engineering Product", team: "Engineering" },
  "DEMO-CC-103": { name: "Customer Operations", team: "Customer Support" },
  "DEMO-CC-104": { name: "Customer Experience", team: "Customer Support" },
  "DEMO-CC-105": { name: "Finance Operations", team: "Finance" },
  "DEMO-CC-106": { name: "Financial Planning", team: "Finance" },
  "DEMO-CC-107": { name: "Sales North", team: "Sales" },
  "DEMO-CC-108": { name: "Sales South", team: "Sales" },
  "DEMO-CC-109": { name: "Marketing", team: "Marketing" },
  "DEMO-CC-110": { name: "People Operations", team: "People Operations" },
  "DEMO-CC-111": { name: "Shared Administration", team: "Administration" },
  "DEMO-CC-112": { name: "Implementation Services", team: "Implementation" },
  "DEMO-CC-113": { name: "Product Design", team: "Product" },
  "DEMO-CC-114": { name: "Business Operations", team: "Operations" }
};

const response = (body: unknown, status: number, origin: string) => new Response(
  JSON.stringify(body),
  {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": ALLOWED_ORIGINS.has(origin) ? origin : "https://cost-center-explorer-demo.vercel.app",
      "Access-Control-Allow-Headers": "content-type, apikey, x-admin-key",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin"
    }
  }
);

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function isObject(value: unknown): value is Record<string, any> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function validMonth(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-01$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function validate(payload: unknown): { ok: true; data: any } | { ok: false; error: string } {
  if (!isObject(payload)) return { ok: false, error: "Invalid workbook payload." };
  const { employees, cost_centers, allocations } = payload;
  if (!Array.isArray(employees) || !Array.isArray(cost_centers) || !Array.isArray(allocations)) {
    return { ok: false, error: "Required sheets are Employees, Cost_Centers and Monthly_Allocations." };
  }
  if (!employees.length || employees.length > 500 || !cost_centers.length || cost_centers.length > 100 || !allocations.length || allocations.length > 10000) {
    return { ok: false, error: "A sheet is empty or the workbook exceeds permitted row limits." };
  }
  const employeeSet = new Set<string>();
  for (const row of employees) {
    if (!isObject(row)) return { ok: false, error: "Invalid employee row." };
    const match = String(row.employee_code ?? "").match(/^EMP-(\d{4})$/);
    if (!match) return { ok: false, error: "Employee IDs must use synthetic EMP-#### values." };
    const suffix = match[1];
    if (row.display_name !== "Employee " + suffix || row.english_name !== "Employee " + suffix ||
        row.display_email !== "employee" + suffix + "@example.invalid") {
      return { ok: false, error: "Employee names and emails must use the synthetic demo format." };
    }
    if (employeeSet.has(row.employee_code)) return { ok: false, error: "Duplicate employee ID: " + row.employee_code };
    employeeSet.add(row.employee_code);
  }
  const centerSet = new Set<string>();
  const centerMap = new Map<string, { name: string; team: string }>();
  for (const row of cost_centers) {
    if (!isObject(row)) return { ok: false, error: "Invalid cost centre row." };
    const allowed = CENTERS[String(row.cost_center_code ?? "")];
    if (!allowed || row.cost_center_name !== allowed.name || row.team_name !== allowed.team) {
      return { ok: false, error: "Cost centre rows must use approved synthetic demo labels." };
    }
    if (centerSet.has(row.cost_center_code)) return { ok: false, error: "Duplicate cost centre code." };
    centerSet.add(row.cost_center_code);
    centerMap.set(row.cost_center_code, allowed);
  }
  const recordSet = new Set<string>();
  const normalized = [];
  for (const row of allocations) {
    if (!isObject(row)) return { ok: false, error: "Invalid allocation row." };
    const employee = String(row.employee_code ?? "");
    const center = String(row.cost_center_code ?? "");
    if (!validMonth(row.month_start)) return { ok: false, error: "Month values must be first-of-month dates (YYYY-MM-01)." };
    if (!employeeSet.has(employee) || !centerSet.has(center)) return { ok: false, error: "An allocation references a missing employee or cost centre." };
    const expectedKey = row.month_start.slice(0, 7) + "|" + employee;
    if (row.record_key !== expectedKey) return { ok: false, error: "Invalid allocation record key: " + String(row.record_key ?? "") };
    if (recordSet.has(expectedKey)) return { ok: false, error: "Duplicate monthly allocation: " + expectedKey };
    recordSet.add(expectedKey);
    if (row.team_name !== centerMap.get(center)!.team) return { ok: false, error: "Team does not match the assigned cost centre." };
    if (typeof row.active !== "boolean") return { ok: false, error: "The active field must contain TRUE or FALSE." };
    if (!["Baseline", "Continuing", "New joiner", "Leaver"].includes(String(row.status_change))) return { ok: false, error: "Invalid status_change value." };
    if (row.cost_center_change != null && row.cost_center_change !== "") return { ok: false, error: "The synthetic demo requires blank cost_center_change values." };
    if (row.note != null && row.note !== "" && row.note !== "Synthetic portfolio demonstration record") return { ok: false, error: "Notes must be blank or use the synthetic demo note." };
    normalized.push({
      record_key: expectedKey, month_start: row.month_start, employee_code: employee,
      team_name: row.team_name, cost_center_code: center, active: row.active,
      status_change: row.status_change, cost_center_change: null,
      note: row.note == null || row.note === "" ? null : row.note
    });
  }
  return { ok: true, data: { employees, cost_centers, allocations: normalized } };
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  if (req.method === "OPTIONS") return response({ ok: true }, 200, origin);
  if (req.method !== "POST") return response({ error: "Method not allowed." }, 405, origin);
  if (origin && !ALLOWED_ORIGINS.has(origin)) return response({ error: "Origin not allowed." }, 403, origin);

  const suppliedKey = req.headers.get("x-admin-key") ?? "";
  if (!suppliedKey || !safeEqual(await sha256(suppliedKey), EXPECTED_ADMIN_KEY_SHA256)) {
    return response({ error: "Admin access denied. Check your private import key." }, 401, origin);
  }

  const rawBody = await req.text();
  if (new TextEncoder().encode(rawBody).length > 5_000_000) return response({ error: "Workbook payload exceeds 5 MB." }, 413, origin);
  let payload: unknown;
  try { payload = JSON.parse(rawBody); } catch { return response({ error: "Invalid JSON request." }, 400, origin); }
  const checked = validate(payload);
  if (!checked.ok) return response({ error: checked.error }, 400, origin);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  let serverKey = "";
  let isOpaqueSecret = false;
  try {
    const secretMap = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
    serverKey = String(secretMap.default ?? "");
    isOpaqueSecret = serverKey.startsWith("sb_secret_");
  } catch { serverKey = ""; }
  if (!serverKey) {
    serverKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    isOpaqueSecret = false;
  }
  if (!supabaseUrl || !serverKey) return response({ error: "Server-side database credentials are not configured." }, 500, origin);

  const headers: Record<string, string> = {
    "apikey": serverKey,
    "Content-Type": "application/json",
    "Accept": "application/json"
  };
  if (!isOpaqueSecret) headers["Authorization"] = "Bearer " + serverKey;

  const dbResponse = await fetch(supabaseUrl + "/rest/v1/rpc/import_cost_center_dataset", {
    method: "POST", headers,
    body: JSON.stringify({
      p_employees: checked.data.employees,
      p_cost_centers: checked.data.cost_centers,
      p_allocations: checked.data.allocations
    })
  });
  const dbText = await dbResponse.text();
  if (!dbResponse.ok) return response({ error: "Database import failed.", detail: dbText.slice(0, 1000) }, 500, origin);
  let result: unknown;
  try { result = JSON.parse(dbText); } catch { result = { message: "Import completed." }; }
  return response({ ok: true, result }, 200, origin);
});
