const SUPABASE_URL = "https://ozlramjtsknhpyklmwkl.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_RmACFBh_2n1-JyMi3crGBA__yoAiXdx";

function setSyncBadge(text, ok = true) {
  const el = document.getElementById("sbSyncStatus");
  if (!el) return;
  el.textContent = text;
  el.style.background = ok ? "#d8f3dc" : "#fde2e4";
  el.style.color = ok ? "#1b4332" : "#9b2226";
}

async function sbRest(path, { method = "GET", body = null, prefer = "" } = {}) {
  const headers = {
    "apikey": SUPABASE_ANON_KEY,
    "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json"
  };
  if (prefer) headers["Prefer"] = prefer;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase ${res.status}: ${errText}`);
  }
  if (res.status === 204) return null;
  const txt = await res.text();
  return txt ? JSON.parse(txt) : null;
}