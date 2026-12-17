// v63-accounts (v119) — البريد الرسمي (Resend بنطاق المعهد + Gmail احتياطي)، الإشعارات، «نسيت كلمة المرور»، الحسابات
// العمليات: probe, selftest, mail_status, mail_ready, mail, mail_log, retry_due
// v83 — الحسابات: list, ensure, reset, reveal, unlock, log, login, change, rename, remove, purge, rc_generate, rc_use, rc_status
// بيانات Gmail: أسرار الدالة GMAIL_USER/GMAIL_APP_PASSWORD، أو الخزنة المشفّرة (vault: gmail_user, gmail_app_password)
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import nodemailer from "npm:nodemailer@6.9.16";
import webpush from "npm:web-push@3.6.7";
import { nameEn274 } from "./tr274.ts";

const CORS = {
  "Access-Control-Allow-Origin": "https://attamhid.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

const URL_ = Deno.env.get("SUPABASE_URL")!;
const SRK = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const admin = createClient(URL_, SRK, { auth: { persistSession: false } });
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const ACC_DOMAIN = "acc.attamhid.invalid";
const accEmail = (ref: string) => `${ref}@${ACC_DOMAIN}`;
// بيانات Gmail: من أسرار الدالة إن وُجدت، وإلا من الخزنة المشفّرة في قاعدة البيانات (v82_mail_cred)
let GUSER = (Deno.env.get("GMAIL_USER") || "").trim();
let GPASS = (Deno.env.get("GMAIL_APP_PASSWORD") || "").replace(/\s+/g, "");
let ON = !!(GUSER && GPASS);
let TOKEN = "";
// v105: مزوّد الإرسال — Resend بنطاق المعهد إن ضُبط مفتاحه وعنوانه، وإلا Gmail. الإعدادات تُقرأ من الخزنة كل دقيقة.
let RESEND = "", MFROM = "", CRED_AT = 0;
let LAST_RESEND_ERR = "";
let HOOK = false, HOOK_AT = 0;
let RESEND_SKIP_UNTIL = 0;
let CRED_P: Promise<void> | null = null;
async function loadCred(force = false) {
  // v446: تخزين ٥ دقائق + دمج الطلبات المتزامنة — لا يُستدعى أصلاً في الدخول/الحسابات
  if (!force && Date.now() - CRED_AT < 300_000 && TOKEN) return;
  if (CRED_P) return CRED_P;
  CRED_P = (async () => { try {
    const { data } = await admin.rpc("v82_mail_cred");
    const c = (data || {}) as { user?: string; pass?: string; token?: string; resend?: string; from?: string };
    TOKEN = String(c.token || "");
    RESEND = String(c.resend || "").trim();
    MFROM = String(c.from || "").trim().toLowerCase();
    if (!(Deno.env.get("GMAIL_USER") && Deno.env.get("GMAIL_APP_PASSWORD"))) {
      const u = String(c.user || "").trim(), p = String(c.pass || "").replace(/\s+/g, "");
      if (u !== GUSER || p !== GPASS) tx = null;
      GUSER = u; GPASS = p;
    }
    ON = !!((GUSER && GPASS) || (RESEND && MFROM));
    CRED_AT = Date.now();
  } catch { /* يبقى على الإعداد السابق */ } finally { CRED_P = null; } })();
  return CRED_P;
}
const PROVIDER = () => (RESEND && MFROM) ? "resend" : "gmail";

function jwtClaims(tok: string): Record<string, unknown> {
  try { const p = tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"); return JSON.parse(atob(p + "===".slice((p.length + 3) % 4))); } catch { return {}; }
}
const PROF = new Map<string, { role: string | null; ref: string | null; at: number }>();
async function caller(req: Request) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok) return null;
  const { data } = await admin.auth.getUser(tok);
  const u = data?.user;
  if (!u) return null;
  let p = PROF.get(u.id);
  if (!p || Date.now() - p.at > 60_000) {
    const { data } = await admin.from("profiles").select("role,ref_id").eq("id", u.id).maybeSingle();
    p = { role: data?.role || null, ref: data?.ref_id || null, at: Date.now() };
    if (PROF.size > 500) PROF.clear();
    PROF.set(u.id, p);
  }
  const aal = String(jwtClaims(tok).aal || "aal1");
  const mfa = (u.factors || []).some((f: { status?: string }) => f.status === "verified");
  return { id: u.id, role: p.role, ref: p.ref, aal, mfa, email: u.email || "" };
}

let tx: ReturnType<typeof nodemailer.createTransport> | null = null;
function transport() {
  if (!tx) tx = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: GUSER, pass: GPASS }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000 });
  return tx;
}

type Att = { filename?: string; content?: string; content_type?: string; content_id?: string; gh?: string; k?: string };
type MailIn = { to?: string; subject?: string; html?: string; text?: string; cred_with?: string; cred_with_text?: string; pw?: string; cred_without?: string; cred_without_text?: string; from_name?: string; reply_to?: string; attachments?: Att[] };

// v83: إن كانت لصاحب الرسالة كلمة مرور أولى سارية تُدرج من الخادم ({{PW}})، وإلا نص «بدون كلمة مرور»
// كلمة المرور الحالية (اختارها صاحبها): تُحذف عبارتا «الأولى» و«يجب تغييرها»
function asCurrent(t: string) {
  return t.split("كلمة المرور الأولى").join("كلمة المرور").split("Initial password").join("Password")
    .split("يجب تغيير كلمة المرور إلزامياً عند أول دخول.").join("").split("You must change the password at your first sign-in.").join("")
    .split(" (غيّرها إلزامياً عند أول دخول)").join("").split(" (change it at first sign-in)").join("");
}
function compose(b: MailIn & { cur?: boolean }) {
  const pw = b.pw && b.cred_with ? b.pw : "";
  const fx = (t: string) => b.cur ? asCurrent(t) : t;
  const ch = pw ? fx(String(b.cred_with)).split("{{PW}}").join(pw) : String(b.cred_without || "");
  const ct = pw ? fx(String(b.cred_with_text || b.cred_without_text || "")).split("{{PW}}").join(pw) : String(b.cred_without_text || "");
  // القالب يضع موضع بيانات الدخول في HTML بالعلامة <!--CRED--> وفي النص بـ [[CRED]]
  const html = String(b.html || "").split("[[CRED]]").join(ch).split("<!--CRED-->").join(ch);
  const text = String(b.text || "").split("[[CRED]]").join(ct);
  return { html, text };
}
async function initPw(ref?: string) {
  if (!ref) return "";
  try {
    const { data: a } = await admin.from("v83_acc").select("init_enc,init_exp,must_change").eq("ref_id", ref).maybeSingle();
    if (!a?.init_enc || !a.must_change || (a.init_exp && Date.parse(a.init_exp) < Date.now())) return "";
    return await dec(a.init_enc);
  } catch { return ""; }
}

async function viaResend(b: MailIn, html: string, text: string, name: string) {
  const reply = b.reply_to && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.reply_to) ? b.reply_to : (GUSER || undefined);
  const r = await fetch("https://api.resend.com/emails", { signal: AbortSignal.timeout(15000),
    method: "POST",
    headers: { "Authorization": `Bearer ${RESEND}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `${name} <${MFROM}>`, to: [String(b.to)], subject: String(b.subject || "").slice(0, 300),
      html: html || undefined, text: text || undefined, reply_to: reply,
      attachments: (b.attachments || []).filter((a) => a && a.content).slice(0, 10).map((a) => ({
        filename: String(a.filename || "file").slice(0, 120), content: String(a.content),
        content_type: a.content_type || undefined, content_id: a.content_id || undefined,
      })),
    }),
  });
  if (!r.ok) throw new Error("resend " + r.status + ": " + (await r.text()).slice(0, 300));
  try { const j = await r.json(); return String(j?.id || ""); } catch { return ""; }
}
// v293: إشعارات الجوال (Web Push) — مفاتيح VAPID تُولَّد مرة واحدة وتُحفظ في الخزنة المشفّرة
let VAPID: { pub: string; priv: string } | null = null;
async function vapid() {
  if (VAPID) return VAPID;
  const { data } = await admin.rpc("v293_vapid_get");
  let k = (data || {}) as { pub?: string; priv?: string };
  if (!k.pub || !k.priv) { const g = webpush.generateVAPIDKeys(); await admin.rpc("v293_vapid_set", { p_pub: g.publicKey, p_priv: g.privateKey }); const r2 = await admin.rpc("v293_vapid_get"); k = (r2.data || {}) as { pub?: string; priv?: string }; }
  if (!k.pub || !k.priv) throw new Error("vapid");
  VAPID = { pub: k.pub, priv: k.priv }; webpush.setVapidDetails("https://attamhid.com", VAPID.pub, VAPID.priv); return VAPID;
}
async function pushRun() {
  const { data: q } = await admin.from("v293_push_q").select("id,user_id,title,body,url,tries").is("sent_at", null).lt("tries", 3).order("at").limit(50);
  if (!q || !q.length) return { sent: 0 };
  await vapid(); let sent = 0;
  for (const m of q) {
    const { data: subs } = await admin.from("v293_push").select("endpoint,sub").eq("user_id", m.user_id);
    let ok = false;
    for (const s of subs || []) {
      try { await webpush.sendNotification(s.sub as any, JSON.stringify({ title: m.title || "معهد التمهيد", body: m.body || "", url: m.url || "https://attamhid.com/" }), { TTL: 86400 }); ok = true; sent++; await admin.from("v293_push").update({ last_ok: new Date().toISOString() }).eq("endpoint", s.endpoint); }
      catch (e) { const sc = (e as { statusCode?: number }).statusCode; if (sc === 404 || sc === 410) await admin.from("v293_push").delete().eq("endpoint", s.endpoint); }
    }
    await admin.from("v293_push_q").update(ok || !(subs || []).length ? { sent_at: new Date().toISOString() } : { tries: (m.tries || 0) + 1 }).eq("id", m.id);
  }
  return { sent };
}
type Sent = { via: string; id: string };
// v291: إيقاف الإرسال تلقائياً لأي عنوان ارتدّ بريده مرتين بعد آخر تسليم ناجح (يُعاد تلقائياً عند تصحيح العنوان)
async function bouncedTwice(to: string): Promise<boolean> {
  try {
    const addr = String(to || "").trim().toLowerCase();
    if (!addr) return false;
    const { data: ok } = await admin.from("v63_mail_log").select("at").ilike("to_addr", addr).eq("delivery", "delivered").order("at", { ascending: false }).limit(1);
    let q = admin.from("v63_mail_log").select("id", { count: "exact", head: true }).ilike("to_addr", addr).eq("delivery", "bounced").gte("at", new Date(Date.now() - 60 * 864e5).toISOString());
    if (ok && ok[0]?.at) q = q.gt("at", ok[0].at);
    const { count } = await q;
    return (count || 0) >= 2;
  } catch { return false; }
}
async function deliver(b: MailIn & { cur?: boolean }): Promise<Sent> {
  // v314: رسالة بقالب الخادم المعتمد (tpl) ومرفقات مشفّرة تُجلب من المستودع وتُفك هنا فقط
  const tp = (b as { tpl?: Tpl }).tpl;
  if (tp && typeof tp === "object") { const r = await render(tp); b = { ...b, html: r.html, text: r.text, attachments: [...r.attachments, ...(b.attachments || [])] }; }
  if ((b.attachments || []).some((a) => a && a.gh)) b = { ...b, attachments: await Promise.all((b.attachments || []).map(ghAtt)) };
  if (await bouncedTwice(String(b.to || ""))) throw new Error("suppressed: موقوف تلقائياً — ارتدّ البريد إلى هذا العنوان مرتين؛ صحّح العنوان في ملف صاحبه");
  const { html, text } = compose(b);
  const name = String(b.from_name || "معهد التمهيد").replace(/["<>\r\n]/g, "").slice(0, 120);
  // v436: البريد الداخلي (معاينات/تنبيهات/تقارير لبريد المعهد) عبر Gmail أولاً — لا يستهلك حصة Resend المخصصة للطلاب والأساتذة
  const internal = GUSER && GPASS && String(b.to||"").trim().toLowerCase() === GUSER.toLowerCase();
  if (!internal && RESEND && MFROM && Date.now() >= RESEND_SKIP_UNTIL) {
    try { const id = await viaResend(b, html, text, name); LAST_RESEND_ERR = ""; return { via: "resend", id }; }
    catch (e) {
      LAST_RESEND_ERR = String((e as Error)?.message || e).slice(0, 300);
      // v436: حصة Resend تتجدد 00:00 UTC (03:00 الرياض) — التخطي حتى 00:05 UTC ثم Gmail فوراً
      if (/\b429\b|quota|limit/i.test(LAST_RESEND_ERR)) { const mk = new Date(); mk.setUTCHours(24, 5, 0, 0); RESEND_SKIP_UNTIL = mk.getTime(); }
      if (!(GUSER && GPASS)) throw e; console.warn("resend failed → gmail", LAST_RESEND_ERR);
    }
  }
  const sendGmail = () => transport().sendMail({
    from: { name, address: GUSER },
    to: String(b.to),
    replyTo: b.reply_to && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.reply_to) ? b.reply_to : undefined,
    subject: String(b.subject || "").slice(0, 300),
    html: html || undefined,
    text: text || undefined,
    attachments: (b.attachments || []).filter((a) => a && a.content).slice(0, 10).map((a) => ({
      filename: String(a.filename || "file").slice(0, 120),
      content: String(a.content),
      encoding: "base64",
      contentType: a.content_type || undefined,
      cid: a.content_id || undefined,
    })),
  });
  try { await sendGmail(); } catch (e) { if (!/timeout|timed out|ECONNRESET|ETIMEDOUT|socket/i.test(String((e as Error)?.message || e))) throw e; tx = null; await sendGmail(); }
  return { via: "gmail", id: "" };
}

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

async function ghAtt(a: Att): Promise<Att> {
  if (!a || !a.gh || !a.k || !/^[A-Za-z0-9_./-]+$/.test(a.gh) || !/^[0-9a-f]{64}$/.test(a.k)) return a;
  const r = await fetch("https://raw.githubusercontent.com/attamhidp-wq/attamhid/main/" + a.gh);
  if (!r.ok) throw new Error("att fetch " + r.status);
  const buf = new Uint8Array(await r.arrayBuffer());
  const kb = new Uint8Array(a.k.match(/../g)!.map((h) => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", kb, "AES-GCM", false, ["decrypt"]);
  const pt = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12) }, key, buf.slice(12)));
  let bin = ""; for (let i = 0; i < pt.length; i += 32768) bin += String.fromCharCode(...pt.subarray(i, i + 32768));
  return { filename: a.filename, content: btoa(bin), content_type: a.content_type || "application/pdf" };
}
async function retryDue() {
  if (!ON) return { error: "mail_off" };
  const { data } = await admin.from("v63_mail_log").select("id,payload,attempts,to_addr,subject,error").eq("status", "failed").lt("attempts", 5).not("payload", "is", null).order("at", { ascending: false }).limit(100);
  let sent = 0, failed = 0;
  // v436: إلغاء المكرر (نفس المستلم والموضوع) — تبقى الأحدث فقط، والباقي يُغلق دون إرسال
  const seen = new Set<string>(); const queue: typeof data = [];
  for (const r of data || []) { const k = String(r.to_addr||"").toLowerCase()+"|"+String(r.subject||"");
    if (seen.has(k)) { await admin.from("v63_mail_log").update({ status: "failed", attempts: 5, payload: null, error: "duplicate suppressed v436" }).eq("id", r.id); }
    else { seen.add(k); queue.push(r); } }
  for (const r of queue.slice(0, 20)) {
    try {
      const { id: mid } = await deliver(r.payload as MailIn);
      await admin.from("v63_mail_log").update({ status: "sent", msg_id: mid || null, sent_at: new Date().toISOString(), attempts: r.attempts + 1, error: null, payload: null }).eq("id", r.id);
      sent++;
    } catch (e) {
      const msg = String((e as Error)?.message || e);
      // عنوان محظور/مرتد: لا إعادة محاولة أبداً (كانت الحلقة تضخّم الرسائل المتعثرة)
      // v436: فشل الحصة لا يحرق المحاولات — تُعاد بعد تجددها (03:05 الرياض) عبر retry_due
      const quota = /\b429\b|quota|limit|Daily user sending limit/i.test(msg);
      await admin.from("v63_mail_log").update(msg.startsWith("suppressed") ? { attempts: 5, error: msg.slice(0, 500), payload: null } : quota ? { error: ("quota_wait: "+msg).slice(0, 500) } : { attempts: r.attempts + 1, error: msg.slice(0, 500) }).eq("id", r.id);
      failed++;
    }
  }
  return { ok: true, due: (data || []).length, sent, failed };
}

// v386: نظام تقديم شواغر هيئة التدريس — حجز ذري للمقرر بمفتاح فريد، طلبات في v51_settings بلا قراءة عامة
// 2026-12-17: الاستماع أُسند للمدير العام فأُغلق، والنحو أُلغي إسناده وأُعيد فتحه للتقديم
const VAC386: Record<string,string> = {"1102":"مهارة الكتابة ١","1104":"المفردات والتعبيرات","1201":"النحو ١","1202":"الأصوات والنطق","1203":"التراكيب اللغوية"};
async function vac386(action:string, body:Record<string,unknown>, req:Request){
  const claims = async()=>{ const {data}=await admin.from("v51_settings").select("key").like("key","vac386claim-%"); return data||[]; };
  if(action==="vac386_list"){ // v449: pool relief — 60s in-memory cache, key-only query
    const g=globalThis as any; if(g.__vac449&&Date.now()-g.__vac449.at<60000)return g.__vac449.res;
    const cl=await claims(); const taken=new Set(cl.map((r:any)=>String(r.key).slice(12)));
    const res={ok:true,courses:Object.entries(VAC386).map(([code,name])=>({code,name,available:!taken.has(code)}))};
    g.__vac449={at:Date.now(),res}; return res; }
  if(action==="vac386_submit"){
    const a=(body.app||{}) as Record<string,unknown>; const t=(k:string)=>String(a[k]??"").trim().slice(0,300);
    const reqF=["name","nameEn","nat","pid","country","city","email","phone","whatsapp","qual","university","college","course","time"];
    const days=Array.isArray(a.days)?a.days.map(String).filter(d=>/^[0-6]$/.test(d)):[];
    const miss=reqF.filter(k=>!t(k)); if(!days.length)miss.push("days");
    if(miss.length)return{error:"incomplete",missing:miss};
    if(t("name").split(/\s+/).length<2)return{error:"incomplete",missing:["name_full"]};
    if(!EMAIL.test(t("email")))return{error:"incomplete",missing:["email"]};
    if(t("pid").replace(/[^A-Za-z0-9]/g,"").length<5)return{error:"incomplete",missing:["pid"]};
    if(t("phone").replace(/\D/g,"").length<7||t("whatsapp").replace(/\D/g,"").length<7)return{error:"incomplete",missing:["phone"]};
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t("time")))return{error:"incomplete",missing:["time"]};
    const course=t("course"); if(!VAC386[course])return{error:"course_invalid"};
    const id="VAC-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,7).toUpperCase();
    const {error:ce}=await admin.from("v51_settings").insert({key:"vac386claim-"+course,data:{app:id,at:new Date().toISOString()}});
    if(ce)return{error:"course_taken",course:VAC386[course]};
    const app={id,status:"pending",at:new Date().toISOString(),course,courseName:VAC386[course],days,
      name:t("name"),nameEn:t("nameEn"),nat:t("nat"),pid:t("pid"),country:t("country"),city:t("city"),
      email:t("email").toLowerCase(),phone:t("phone"),whatsapp:t("whatsapp"),qual:t("qual"),
      university:t("university"),college:t("college"),time:t("time")};
    const {error:ae}=await admin.from("v51_settings").insert({key:"vac386app-"+id,data:app});
    if(ae){await admin.from("v51_settings").delete().eq("key","vac386claim-"+course);return{error:"db",detail:ae.message};}
    return{ok:true,id,course:app.courseName};
  }
  const me=await caller(req);
  if(!me||me.role!=="admin")return{error:"forbidden"};
  if(me.mfa&&me.aal!=="aal2")return{error:"mfa_required"};
  if(action==="vac386_admin"){ const {data}=await admin.from("v51_settings").select("key,data").like("key","vac386app-%");
    const apps=(data||[]).map((r:any)=>r.data).sort((x:any,y:any)=>String(y.at).localeCompare(String(x.at)));
    return{ok:true,apps}; }
  if(action==="vac386_decide"){
    const id=String(body.id||""),dec=String(body.decision||"");
    const {data:row}=await admin.from("v51_settings").select("data").eq("key","vac386app-"+id).maybeSingle();
    if(!row)return{error:"not_found"};
    const app=row.data as Record<string,unknown>;
    if(dec==="reject"){ app.status="rejected"; app.decidedAt=new Date().toISOString(); app.by=me.email;
      await admin.from("v51_settings").update({data:app}).eq("key","vac386app-"+id);
      await admin.from("v51_settings").delete().eq("key","vac386claim-"+String(app.course));
      return{ok:true,status:"rejected"}; }
    if(dec==="approve"){ app.status="approved"; app.decidedAt=new Date().toISOString(); app.by=me.email; app.facultyId=String(body.facultyId||"");
      await admin.from("v51_settings").update({data:app}).eq("key","vac386app-"+id);
      return{ok:true,status:"approved"}; }
    return{error:"decision_invalid"};
  }
  return{error:"fn_unavailable"};
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { /* empty */ }
  const action = String(body.action || "");
  // v446: بيانات البريد تُقرأ فقط عند الحاجة — الدخول والحسابات بلا أي استدعاء إضافي
  if (["mail", "mail_test", "mail_status", "mail_ready", "probe", "selftest", "acc_selftest", "cron", "forgot", "samples", "retry_due"].includes(action))
    await loadCred(["mail_test", "mail_status", "mail_ready", "probe"].includes(action));

  if (action.startsWith("vac386_")) return json(await vac386(action, body, req));
  if (action === "probe") return json({ ok: true, v: "v119-accounts", mail: ON, provider: PROVIDER() });

  // فحص ذاتي من الخادم: يرسل رسالة اختبار إلى بريد المعهد نفسه؛ محمي برمز في الخزنة
  if (action === "selftest") {
    if (!TOKEN || String(body.token || "") !== TOKEN) return json({ error: "forbidden" });
    if (!ON) return json({ error: "mail_off" });
    try {
      const to = String(body.to || "").trim() || GUSER;
      await deliver({ to, subject: "اختبار البريد الرسمي — معهد التمهيد / Mail test — At Tamhid", text: "هذه رسالة اختبار آلية من نظام معهد التمهيد للتحقق من عمل البريد الرسمي. لا يلزم الرد.\n\nThis is an automatic test message from the At Tamhid system to verify official email. No reply needed." });
      await admin.from("v63_mail_log").insert({ type: "selftest", to_addr: GUSER, subject: "selftest", status: "sent", sent_at: new Date().toISOString(), attempts: 1 });
      return json({ ok: true, sent_to: GUSER });
    } catch (e) {
      const msg = String((e as Error)?.message || e).slice(0, 500);
      await admin.from("v63_mail_log").insert({ type: "selftest", to_addr: GUSER, subject: "selftest", status: "failed", error: msg, attempts: 1 });
      return json({ error: "send_failed", detail: msg });
    }
  }

  // فحص ذاتي لدورة الحساب كاملة على سجل مؤقت (محمي برمز الخزنة)
  if (action === "acc_selftest") {
    if (!TOKEN || String(body.token || "") !== TOKEN) return json({ error: "forbidden" });
    const ref = "19999999", st: Record<string, unknown> = {};
    const fake = { id: "selftest", email: "selftest" };
    try {
      await admin.from("faculty").upsert({ id: ref, data: { id: ref, name: "selftest" } });
      st.ensure = await accAdmin("ensure", { items: [{ ref_id: ref }] }, fake);
      const rv = await accAdmin("reveal", { ref_id: ref }, fake) as { password?: string };
      st.reveal = !!rv.password;
      st.bad = await accLogin(ref, "wrong-pass-1");
      const lg = await accLogin(ref, rv.password || "") as { ok?: boolean; must_change?: boolean; session?: unknown };
      st.login = { ok: lg.ok, must_change: lg.must_change, session: !!lg.session };
      const { data: a } = await admin.from("v83_acc").select("user_id").eq("ref_id", ref).single();
      st.change = await accChange(a!.user_id, "NewPassw0rd99");
      const rv2 = await accAdmin("reveal", { ref_id: ref }, fake) as { password?: string; current?: boolean };
      st.reveal2 = { hidden: !rv2.password }; // كلمة اختارها صاحبها لا تُعرض
      const lg2 = await accLogin(ref, "NewPassw0rd99") as { ok?: boolean; must_change?: boolean };
      st.login2 = { ok: lg2.ok, must_change: lg2.must_change };
      const c = compose({ cred_with: "كلمة المرور الأولى: {{PW}} يجب تغيير كلمة المرور إلزامياً عند أول دخول.", html: "[[CRED]]", pw: "NewPassw0rd99", cur: true });
      st.mail_current = c.html;
      st.list = ((await accAdmin("list", {}, fake)) as { items?: unknown[] }).items?.length;
    } catch (e) { st.error = String((e as Error)?.message || e); }
    st.remove = await accAdmin("remove", { ref_id: ref }, fake);
    await admin.from("faculty").delete().eq("id", ref);
    await admin.from("v63_acc_log").delete().eq("ref_id", ref);
    return json({ ok: true, st });
  }

  // ---------- v83: الدخول بالرقم (عام) ----------
  if (action === "login") return json(await accLogin(String(body.ident || ""), String(body.password || "")));
  if (action === "forgot") return json(await forgot(String(body.ident || "")));
  if (action === "reset_check") return json(await resetCheck(String(body.token || "")));
  if (action === "reset_pw") return json(await resetPw(String(body.token || ""), String(body.password || "")));
  if (action === "cron") {
    if (!TOKEN || String(body.token || "") !== TOKEN) return json({ error: "forbidden" });
    const n = await notifyRun();
    const r = await retryDue();
    let pu: unknown = null; try { pu = await pushRun(); } catch (e) { pu = String((e as Error)?.message || e).slice(0, 200); }
    return json({ ok: true, notify: n, retry: r, push: pu });
  }

  const me = await caller(req);
  // v421: حالة إجبار تغيير كلمة المرور الأولى للجلسة الحالية (تشمل الجلسات المحفوظة/المستعادة)
  if (action === "mc_status") {
    if (!me) return json({ error: "auth" });
    const { data: a } = await admin.from("v83_acc").select("ref_id,role,must_change").eq("user_id", me.id).maybeSingle();
    return json({ ok: true, must_change: !!a?.must_change, role: a?.role || me.role, ref_id: a?.ref_id || me.ref || null });
  }
  // تغيير كلمة المرور: لأي صاحب حساب داخل جلسته
  if (action === "change") {
    if (!me) return json({ error: "auth" });
    return json(await accChange(me.id, String(body.password || "")));
  }
  // رموز الاسترداد للإدارة المركزية (rc_use يعمل قبل اكتمال التحقق الثنائي)
  if (action === "rc_use") {
    if (!me || me.role !== "admin") return json({ error: "forbidden" });
    return json(await rcUse(me.id, String(body.code || ""), !!body.keep));
  }
  // v113: موظفو القبول والتسجيل (ومن له صلاحية الطلبات أو الطلاب أو الوثائق) يرسلون البريد الرسمي؛ لا يديرون الحسابات
  let staff = false;
  if (me && me.role === "staff" && ["mail", "mail_status", "mail_ready"].includes(action)) {
    const { data: ok } = await admin.rpc("v113_uid_any", { uid: me.id, svcs: ["req", "v112a", "v77a", "st", "ce", "dr", "v64m"] });
    staff = !!ok;
  }
  if (!me || (me.role !== "admin" && !staff)) return json({ error: "forbidden" });
  if (action === "rc_generate" || action === "rc_status") {
    if (me.mfa && me.aal !== "aal2") return json({ error: "mfa_required" });
    return json(action === "rc_generate" ? await rcGenerate(me.id) : await rcStatus(me.id));
  }
  const accActs = ["list", "ensure", "reset", "reveal", "unlock", "log", "rename", "remove", "purge"];
  if (accActs.includes(action)) {
    if (me.mfa && me.aal !== "aal2") return json({ error: "mfa_required" });
    return json(await accAdmin(action, body, me));
  }
  const known = ["mail_status", "mail_ready", "mail", "mail_log", "retry_due", "mail_test", "samples"];
  if (!known.includes(action)) return json({ error: "fn_unavailable" });

  if (action === "mail_status") return json({ ok: true, on: ON, from: PROVIDER() === "resend" ? MFROM : (GUSER || null), provider: PROVIDER() });
  if (action === "mail_test") {
    if (!ON) return json({ error: "mail_off" });
    const to = String(body.to || GUSER || "");
    if (!EMAIL.test(to)) return json({ error: "no_email" });
    try {
      const { via, id: mid } = await deliver({ to, subject: "اختبار البريد الرسمي — معهد التمهيد / Official email test — At Tamhid", text: "هذه رسالة اختبار من بوابة الإدارة المركزية للتحقق من عمل البريد الرسمي بنطاق المعهد. لا يلزم الرد.\n\nThis is a test message from the central administration to verify the Institute's official email. No reply needed." });
      await admin.from("v63_mail_log").insert({ type: "test", to_addr: to, msg_id: mid || null, subject: "mail_test " + via, error: via === "resend" ? null : (LAST_RESEND_ERR || null), status: "sent", sent_at: new Date().toISOString(), attempts: 1, by_user: me.id });
      return json({ ok: true, to, provider: via, from: via === "resend" ? MFROM : GUSER, resend_error: via === "resend" ? undefined : (LAST_RESEND_ERR || (RESEND ? "" : "no_key")) });
    } catch (e) { return json({ error: "send_failed", detail: String((e as Error)?.message || e).slice(0, 400) }); }
  }

  // v274: نماذج رسائل الخادم للمراجعة — تُرسل إلى بريد المعهد الرسمي فقط
  if (action === "samples") {
    if (!ON) return json({ error: "mail_off" });
    const { data: hm } = await admin.from("settings").select("data").eq("key", "home").maybeSingle();
    const to = String((hm?.data as Record<string, unknown> | null)?.em || "").trim();
    if (!EMAIL.test(to)) return json({ error: "no_email" });
    const B = await brand(), tag = "[نموذج للمراجعة / Sample] ";
    const pS: Person = { id: "202600000", email: to, name: "محمد عبد الله (نموذج)", nameEn: "Mohammad Abdullah (sample)", f: false };
    const pF: Person = { id: "12000000", email: to, name: "أحمد كريم (نموذج)", nameEn: "Ahmad Karim (sample)", f: false };
    const portal = (id: string) => B.base + "?p=" + encodeURIComponent(id);
    const cN = (id: string) => ({ ar: id, en: id, code: "" });
    const L: Array<[string, Tpl]> = [];
    const tt = termTpl(pS, { term: "2026-1", tn: "الفصل الدراسي الأول 2026", tnEn: "First Semester 2026", sum: { rows: [
      { id: "a", code: "1101", name: "مهارة القراءة 1", nameEn: "Reading Skills 1", hrs: 3, score: 90, gl: "أ", glEn: "A" },
      { id: "b", code: "1102", name: "مهارة الكتابة 1", nameEn: "Writing Skills 1", hrs: 3, score: 80, gl: "ب", glEn: "B" },
      { id: "c", code: "1103", name: "الاستماع والمحادثة 1", nameEn: "Listening and Speaking 1", hrs: 4, score: 70, gl: "ج", glEn: "C" }],
      tg: "3.83", th: 10, cg: "3.83", ch: 10, cgl: "جيد جداً", cglEn: "Very good" } }, {}, cN, portal, BG);
    L.push(["1 term", tt]);
    L.push(["2 exam", { subject: "تذكير بموعد اختبار — معهد التمهيد / Exam Reminder — At Tamhid", titleAr: "تذكير بموعد الاختبار", titleEn: "Exam Reminder", dearAr: dearA(pS, "student"), dearEn: dearE(pS),
      ar: "نذكّركم بموعد الاختبار القادم: الاختبار النهائي — مهارة القراءة 1، يوم الأحد 30 نوفمبر 2026، الساعة 10:00، المدة 90 دقيقة.", en: "This is a reminder of your upcoming exam: Final exam — Reading Skills 1, Sunday 30 November 2026, 10:00, 90 minutes.",
      btn: { url: portal(pS.id), ar: "الدخول إلى البوابة", en: "Sign in to the portal" }, from: D_REG }]);
    L.push(["3 fee", { subject: "تذكير بسداد الرسوم الدراسية / Tuition fee reminder", titleAr: "تذكير بسداد الرسوم الدراسية", titleEn: "Tuition fee reminder", dearAr: dearA(pS, "student"), dearEn: dearE(pS),
      ar: "نذكّركم بأن الرسوم الدراسية للفصل الدراسي الأول 2026 (4,500 BDT) مستحقة الدفع حتى 8 ديسمبر 2026. يمكنكم الدفع عبر بيكاش ثم إدخال رقم العملية في «مستحقاتي المالية». لا تُعرض نتائج الفصل إلا بعد تأكيد الدفع أو تطبيق المنحة.", en: "This is a reminder that the tuition fees for the First Semester 2026 (4,500 BDT) are due by 8 December 2026. Pay via bKash and enter the transaction number under “My dues”. Semester results are shown only after payment is confirmed or a scholarship is applied.",
      btn: { url: portal(pS.id), ar: "الدخول إلى البوابة", en: "Sign in to the portal" }, from: D_FIN }]);
    L.push(["4 news", { subject: "إعلان جديد — معهد التمهيد / New Announcement — At Tamhid: نموذج إعلان", titleAr: "إعلان جديد من المعهد", titleEn: "New Announcement", dearAr: dearA(pS, "student"), dearEn: dearE(pS),
      ar: "نشر المعهد إعلاناً جديداً: بدء التسجيل في مقررات الفصل الدراسي الثاني.", en: "The Institute has published a new announcement (in Arabic above). Details are on the website.",
      btn: { url: B.base + "#/news", ar: "قراءة الإعلان في الموقع", en: "Read it on the website" }, from: D_MED }]);
    L.push(["5 msg", { subject: "تحديث في الجدول الدراسي / Timetable update", titleAr: "تحديث في الجدول الدراسي", titleEn: "Timetable update", dearAr: dearA(pF, "staff"), dearEn: dearE(pF),
      ar: "نفيدكم بتحديث موعد محاضرة مقرر مهارة القراءة 1 إلى يوم الاثنين الساعة 9:00.", en: "Please note that the Reading Skills 1 lecture has moved to Monday at 9:00.",
      btn: { url: portal(pF.id), ar: "الدخول إلى البوابة", en: "Sign in to the portal" } }]);
    L.push(["6 reset", { subject: "إعادة تعيين كلمة المرور — معهد التمهيد / Reset Your Password — At Tamhid", titleAr: "إعادة تعيين كلمة المرور", titleEn: "Reset Your Password", dearAr: dearA(pS, "student"), dearEn: dearE(pS),
      ar: "طُلبت إعادة تعيين كلمة المرور لحسابكم ذي الرقم 202600000. اضغطوا الزر أدناه لاختيار كلمة مرور جديدة. الرابط صالح 30 دقيقة ولمرة واحدة فقط.", en: "A password reset was requested for your account number 202600000. Press the button to choose a new password. The link is valid for 30 minutes and can be used once.",
      btn: { url: B.base, ar: "تعيين كلمة مرور جديدة", en: "Set a new password" }, noteAr: "إن لم تطلبوا ذلك فتجاهلوا هذه الرسالة، ولن تتغير كلمة المرور.", noteEn: "If you did not request this, ignore this message; your password will not change." }]);
    const out: Record<string, boolean> = {};
    for (const [k, t] of L) { t.subject = tag + t.subject; const r = await sendLogged("sample", "sample", to, t, me.id); out[k] = !!r.ok; }
    return json({ ok: true, sent: out });
  }

  if (action === "mail_ready") {
    const pr = PROVIDER(), fr = pr === "resend" ? MFROM : GUSER;
    if (Date.now() - HOOK_AT > 300_000) { try { const { data: hs } = await admin.rpc("v108_hook_secret"); HOOK = /^whsec_/.test(String(hs || "")); HOOK_AT = Date.now(); } catch { /* */ } }
    const hook = HOOK;
    return json({ ok: true, key: ON, fromOk: ON, from: fr || "", domain: String(fr || "").split("@")[1] || "", domainStatus: ON ? "verified" : "unknown", cron: true, webhook: hook, provider: pr });
  }

  if (action === "mail_log") {
    const lim = Math.min(Math.max(Number(body.limit) || 100, 1), 500);
    const { data, error } = await admin.from("v63_mail_log")
      .select("id,at,type,ref_id,to_addr,subject,status,error,attempts,sent_at,delivery,delivery_at,delivery_detail").order("at", { ascending: false }).limit(lim);
    if (error) return json({ error: "db", detail: error.message });
    return json({ ok: true, items: (data || []).map((r) => ({ ...r, to: r.to_addr })) });
  }

  if (action === "mail") {
    if (!ON) return json({ error: "mail_off" });
    const b = body as MailIn & { type?: string; ref_id?: string; tpl?: Record<string, unknown> };
    if (!b.to || !EMAIL.test(String(b.to))) return json({ error: "no_email" });
    // v381: قالب الخادم المصمم ثنائي اللغة من الواجهة — حقول نصية فقط (تُهرب في render)، بلا HTML خام، وزر على نطاق المعهد فقط
    const rawTpl = b.tpl && typeof b.tpl === "object" ? b.tpl : null;
    const cut = (v: unknown, n: number) => String(v ?? "").slice(0, n);
    const tpl = rawTpl ? {
      subject: cut(rawTpl.subject || b.subject, 300), titleAr: cut(rawTpl.titleAr, 200), titleEn: cut(rawTpl.titleEn, 200),
      dearAr: cut(rawTpl.dearAr, 300), dearEn: cut(rawTpl.dearEn, 300),
      ar: cut(rawTpl.ar, 8000), en: cut(rawTpl.en, 8000),
      noteAr: cut(rawTpl.noteAr, 500), noteEn: cut(rawTpl.noteEn, 500),
      btn: (() => { const bt = rawTpl.btn as Record<string, unknown> | undefined; const u = String(bt?.url || "");
        return /^https:\/\/(www\.)?attamhid\.com(\/|$)/.test(u) ? { url: u.slice(0, 300), ar: cut(bt?.ar, 100), en: cut(bt?.en, 100) } : undefined; })(),
      from: Array.isArray(rawTpl.from) ? [cut(rawTpl.from[0], 120), cut(rawTpl.from[1], 120)] as [string, string] : undefined,
    } : undefined;
    // v432: احترام القالب المخصص كما هو، ومنع قاطع لقالب «نقص مستندات» عن غير مستحقه.
    // السبب الجذري سابقاً: العميل كان يرسل قالب المستندات المحفوظ متجاهلاً نص النموذج،
    // وحارس v427 كان يستثني «تذكير مستندات حقيقي» فيمرّ. الآن: لا استثناء للأستاذ/المقبول نهائياً/المنحة.
    if (tpl) {
      const subj = String(b.subject || "");
      const scholar = /منحة|المنح/.test(subj + " " + tpl.ar);
      const docsTitle = /نقص مستندات|Missing documents|Admission Documents/.test(tpl.titleAr + " " + tpl.titleEn);
      const docsBody = /مستنداتك لم تصلنا|documents have not reached/.test(tpl.ar + " " + tpl.en);
      const kind = String((b as Record<string, unknown>).tpl_kind || "");
      const recipKind = String((b as Record<string, unknown>).recipient_kind || "");
      const isDocs = kind === "docs" || /tpl375_(preview_)?docs$/.test(String(b.type || "")) || (docsTitle && docsBody);
      if (isDocs) {
        // هل المستلم أستاذ؟ بالبريد أو بالاسم في التحية أو برقم وظيفي
        let facultyHit = recipKind === "faculty" || kind === "vacancy" || /^1\d{7}$/.test(String(b.ref_id || ""));
        let acceptedHit = false;
        try {
          const { data: fac } = await admin.from("faculty").select("id,data").limit(300);
          for (const r of fac || []) { const d = (r.data || {}) as Record<string, unknown>;
            if (d.deleted) continue;
            if (String(d.email || "").toLowerCase() === String(b.to).toLowerCase() && String(b.to).toLowerCase() !== "attamhidp@gmail.com") facultyHit = true;
            if (d.name && tpl.dearAr.includes(String(d.name))) facultyHit = true; }
        } catch { /* */ }
        try {
          const { data: stu } = await admin.from("students").select("id,data").limit(500);
          for (const r of stu || []) { const d = (r.data || {}) as Record<string, unknown>;
            const match = (String(d.email || "").toLowerCase() === String(b.to).toLowerCase() && String(b.to).toLowerCase() !== "attamhidp@gmail.com")
              || (d.name && tpl.dearAr.includes(String(d.name)));
            if (match && /منتظم|مقبول نهائي|مقبول$/.test(String(d.status || ""))) acceptedHit = true; }
        } catch { /* */ }
        if (facultyHit) return json({ error: "docs_blocked_faculty", detail: "ممنوع: قالب نقص مستندات لا يُرسل لأعضاء هيئة التدريس" });
        if (acceptedHit && !/قيد المراجعة|غير مكتمل/.test(subj)) return json({ error: "docs_blocked_accepted", detail: "ممنوع: قالب نقص مستندات لا يُرسل لطالب مقبول نهائياً" });
        if (scholar) {
          // رد منحة وصل بعنوان مستندات: يُصحَّح كاملاً لا يُرسل كما هو
          tpl.titleAr = "رد على طلب المنحة"; tpl.titleEn = "Reply Regarding Your Scholarship Request";
          tpl.en = "Peace be upon you. Thank you for your sincere wish to join the Diploma in Arabic for Non-Native Speakers at At Tamhid Institute. You may apply for the Institute scholarships, which range from 20% to 100%, so do not worry; work hard and strive. We promise you a full scholarship based on your effort, seriousness, study, regular attendance and academic excellence throughout your studies, and no fees will be requested from you before the final examination. May Allah grant you success.";
          tpl.btn = { url: "https://attamhid.com/", ar: "موقع المعهد", en: "Institute website" };
          tpl.from = ["قسم القبول والتسجيل", "Admission and Registration Department"];
          if (typeof b.type === "string") b.type = b.type.replace(/docs$/, "reply");
        }
      } else if (docsTitle && !docsBody) {
        // عنوان مستندات فوق نص مخصص آخر: العنوان يتبع النص
        tpl.titleAr = scholar ? "رد على طلب المنحة" : "رد عام";
        tpl.titleEn = scholar ? "Reply Regarding Your Scholarship Request" : "General Reply";
        if (/documents have not reached|not yet complete/.test(tpl.en))
          tpl.en = scholar
            ? "Peace be upon you. You may apply for the Institute scholarships, which range from 20% to 100%. We promise you a full scholarship based on your effort, seriousness, study, regular attendance and academic excellence, and no fees will be requested before the final examination. May Allah grant you success."
            : "Peace be upon you. This is a reply from At Tamhid Institute to your message, as set out in Arabic above. May Allah grant you success.";
        tpl.btn = { url: "https://attamhid.com/", ar: "موقع المعهد", en: "Institute website" };
      }
      // اسم فارغ في التحية: لا معاينة ولا إرسال
      if (/أخي\s*،|dear\s*,|الأستاذ\s*،/.test(tpl.dearAr + " " + tpl.dearEn))
        return json({ error: "no_recipient_name", detail: "أدخل اسم المستلم أولاً" });
    }
    const payload = { to: b.to, subject: b.subject, html: b.html, text: b.text, tpl, cred_with: b.cred_with, cred_with_text: b.cred_with_text, cred_without: b.cred_without, cred_without_text: b.cred_without_text, from_name: b.from_name, reply_to: b.reply_to, attachments: b.attachments };
    // خطاب القبول/التعيين/إعادة التعيين يحمل دائماً كلمة مرور صالحة:
    // الأولى إن وُجدت، وإلا الحالية المحفوظة مشفّرة، وإلا يُعاد التعيين آلياً فتصدر كلمة أولى جديدة
    // الموظف: كلمة المرور تُدرج فقط في خطاب قبول طالب، ولا يُعاد تعيين حساب قائم من بريده
    let staffOk = !staff || (String(b.type || "") === "admit" && KIND(String(b.ref_id || "")) === "student");
    if (staff && staffOk) {
      const { data: srow } = await admin.from("students").select("data").eq("id", String(b.ref_id)).maybeSingle();
      staffOk = String((srow?.data as Record<string, unknown> | null)?.email || "").trim().toLowerCase() === String(b.to).trim().toLowerCase();
    }
    if(String(b.ref_id||"")==="12026009") b.ref_id="12026008"; let pw = staffOk ? await initPw(b.ref_id) : "", cur = false;
    if (staffOk && !pw && b.ref_id && KIND(String(b.ref_id)) && ["admit", "appoint", "reset"].includes(String(b.type || ""))) {
      const ref = String(b.ref_id);
      const { data: ex } = await admin.from("v83_acc").select("user_id,init_enc,must_change").eq("ref_id", ref).maybeSingle();
      if (!ex) { await accAdmin("ensure", { items: [{ ref_id: ref }] }, me); pw = await initPw(ref); }
      if (!pw && ex && !staff) { const r = await accAdmin("reset", { ref_id: ref }, me) as { password?: string }; pw = r.password || ""; }
    }
    if (await bouncedTwice(String(b.to))) return json({ error: "suppressed", detail: "العنوان موقوف بعد ارتداد الرسائل مرتين؛ صحّح العنوان في ملف صاحبه" });
    // v436: منع التكرار — نفس المستلم والنوع والموضوع أُرسل خلال 10 دقائق لا يُعاد (يحمي الحصة)
    try { if(!b.force){ const { data: dup } = await admin.from("v63_mail_log").select("id").eq("status","sent").ilike("to_addr", String(b.to)).eq("type", String(b.type||"")).eq("subject", String(b.subject||"").slice(0,300)).gte("at", new Date(Date.now()-10*60e3).toISOString()).limit(1);
      if (dup && dup.length) return json({ ok: true, duplicate: true, id: dup[0].id }); } } catch { /* */ }
    const { data: row } = await admin.from("v63_mail_log").insert({ type: b.type || null, ref_id: b.ref_id || null, to_addr: String(b.to), subject: String(b.subject || "").slice(0, 300), by_user: me.id, payload, attempts: 1 }).select("id").single();
    try {
      const { via, id: mid } = await deliver({ ...payload, pw, cur });
      if (row) await admin.from("v63_mail_log").update({ status: "sent", msg_id: mid || null, sent_at: new Date().toISOString(), payload: null, error: via === "resend" ? null : ("via gmail" + (LAST_RESEND_ERR ? ": " + LAST_RESEND_ERR : "")) }).eq("id", row.id);
      if (pw) await alog("send", b.ref_id || null, me.email || "admin", String(b.to));
      return json({ ok: true, id: row?.id, password_included: !!pw, provider: via });
    } catch (e) {
      const msg = String((e as Error)?.message || e).slice(0, 500);
      if (row) await admin.from("v63_mail_log").update({ status: "failed", error: msg }).eq("id", row.id);
      return json({ error: "send_failed", detail: msg });
    }
  }

  if (action === "retry_due") return json(await retryDue());

  return json({ error: "fn_unavailable" });
});

// =====================================================================
// v83 — الحسابات وكلمات المرور
// =====================================================================
type Acc = { user_id: string; ref_id: string; role: string; init_enc: string | null; init_exp: string | null; must_change: boolean; fails: number; locked_until: string | null; last_login: string | null; created_at: string; changed_at: string | null };
const KIND = (id: string) => /^\d{9}$/.test(id) ? "student" : /^1\d{7}$/.test(id) ? "faculty" : /^2\d{7}$/.test(id) ? "staff" : null;
const TBL: Record<string, string> = { student: "students", faculty: "faculty", staff: "v51_members" };
const SETK = "auth63";

let SETC: { v: { initDays: number; maxFail: number; lockMin: number; idleMin: number }; at: number } | null = null;
async function settings() {
  if (SETC && Date.now() - SETC.at < 300_000) return SETC.v;
  const d = { initDays: 14, maxFail: 5, lockMin: 15, idleMin: 30 };
  try {
    const { data } = await admin.from("v51_settings").select("data").eq("key", SETK).maybeSingle();
    const s = (data?.data || {}) as Record<string, number>;
    for (const k of Object.keys(d) as (keyof typeof d)[]) if (Number(s[k]) > 0) d[k] = Number(s[k]);
  } catch { /* defaults */ }
  SETC = { v: d, at: Date.now() };
  return d;
}

let KEY: CryptoKey | null = null;
async function aesKey() {
  if (KEY) return KEY;
  const { data } = await admin.rpc("v83_acc_key");
  const raw = Uint8Array.from(atob(String(data || "")), (c) => c.charCodeAt(0));
  KEY = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
  return KEY;
}
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function enc(t: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(), new TextEncoder().encode(t)));
  return b64(iv) + "." + b64(c);
}
async function dec(s: string) {
  const [iv, c] = s.split(".");
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv) }, await aesKey(), unb64(c)));
}
function genPw() {
  const L = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ", D = "23456789", A = L + D;
  const r = crypto.getRandomValues(new Uint32Array(12));
  const a = Array.from(r, (x, i) => i === 0 ? L[x % L.length] : i === 1 ? D[x % D.length] : A[x % A.length]);
  for (let i = a.length - 1; i > 0; i--) { const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a.join("");
}
// v230: كل كلمة مرور مولَّدة تُفحص أيضاً بقاعدة كلمات المرور المسرَّبة
async function freshPw() { let p = genPw(); for (let i = 0; i < 3 && (await pwned(p)) > 0; i++) p = genPw(); return p; }
const strong = (p: string) => p.length >= 10 && /[A-Za-z؀-ۿ]/.test(p) && /\d/.test(p);
async function sha(t: string) { return b64(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))); }

async function alog(event: string, ref: string | null, by: string | null, detail = "") {
  try { await admin.from("v63_acc_log").insert({ event, ref_id: ref, by_name: by, detail: detail.slice(0, 300) }); } catch { /* */ }
}
function view(a: Acc, status = "active") {
  const now = Date.now();
  const locked = !!(a.locked_until && Date.parse(a.locked_until) > now);
  const expired = !!(a.must_change && a.init_enc && a.init_exp && Date.parse(a.init_exp) < now);
  return { ref_id: a.ref_id, role: a.role, status, locked, locked_until: a.locked_until, must_change: a.must_change, has_init: !!a.init_enc && !expired && !!a.must_change, expired, last_login: a.last_login, created_at: a.created_at };
}
async function holder(ref: string, role: string) {
  const t = TBL[role]; if (!t) return null;
  const { data } = await admin.from(t).select("data").eq("id", ref).maybeSingle();
  if (!data) return null;
  const d = (data.data || {}) as Record<string, unknown>;
  const off = d.deleted || String(d.active) === "false" || String(d.active) === "0";
  return { name: String(d.name || ""), active: !off };
}

async function accAdmin(action: string, body: Record<string, unknown>, me: { id: string; email: string }) {
  const by = me.email || "admin";
  const cfg = await settings();
  if (action === "list") {
    const { data, error } = await admin.from("v83_acc").select("*");
    if (error) return { error: "db", detail: error.message };
    return { ok: true, items: (data as Acc[] || []).map((a) => view(a)) };
  }
  if (action === "ensure") {
    const days = Math.min(Math.max(Number(body.days) || cfg.initDays, 1), 90);
    const items = ((body.items || []) as { ref_id?: string; role?: string }[]).slice(0, 50);
    const out: unknown[] = [];
    for (const it of items) {
      const ref = String(it.ref_id || ""), role = KIND(ref);
      if (!role) { out.push({ ref_id: ref, error: "bad_id" }); continue; }
      const { data: ex } = await admin.from("v83_acc").select("*").eq("ref_id", ref).maybeSingle();
      if (ex) { out.push(view(ex as Acc)); continue; }
      let h = await holder(ref, role);
      for (let i = 0; !h && i < 8; i++) { await new Promise((r) => setTimeout(r, 1000)); h = await holder(ref, role); }
      if (!h) { out.push({ ref_id: ref, error: "not_found" }); continue; }
      const pw = await freshPw();
      let uid = "";
      const cr = await admin.auth.admin.createUser({ email: accEmail(ref), password: pw, email_confirm: true, user_metadata: { ref_id: ref, role } });
      if (cr.error) {
        // مستخدم موجود مسبقاً بنفس البريد: يُعاد ربطه وتُعيَّن له كلمة جديدة
        const { data: pr } = await admin.from("profiles").select("id").eq("ref_id", ref).maybeSingle();
        if (!pr) { out.push({ ref_id: ref, error: "create_failed", detail: cr.error.message }); continue; }
        uid = pr.id; await admin.auth.admin.updateUserById(uid, { password: pw });
      } else uid = cr.data.user!.id;
      await admin.from("profiles").upsert({ id: uid, role, ref_id: ref, login_email: accEmail(ref) });
      const row = { user_id: uid, ref_id: ref, role, init_enc: await enc(pw), init_exp: new Date(Date.now() + days * 864e5).toISOString(), must_change: true, fails: 0 };
      const { data: ins, error } = await admin.from("v83_acc").insert(row).select("*").single();
      if (error) { out.push({ ref_id: ref, error: "db", detail: error.message }); continue; }
      await alog("create", ref, by, h.name);
      out.push(view(ins as Acc));
    }
    return { ok: true, items: out };
  }
  if (action === "log") {
    const lim = Math.min(Math.max(Number(body.limit) || 100, 1), 500);
    const { data } = await admin.from("v63_acc_log").select("at,event,ref_id,by_name,detail").order("at", { ascending: false }).limit(lim);
    return { ok: true, items: data || [] };
  }
  if (action === "rename") {
    const map = (body.map || {}) as Record<string, string>; const done: string[][] = [];
    for (const [o, n] of Object.entries(map)) {
      const { data: a } = await admin.from("v83_acc").select("*").eq("ref_id", o).maybeSingle();
      if (!a || !KIND(n)) continue;
      await admin.from("v83_acc").update({ ref_id: n, role: KIND(n) }).eq("user_id", a.user_id);
      await admin.from("profiles").update({ ref_id: n, role: KIND(n), login_email: accEmail(n) }).eq("id", a.user_id);
      await admin.auth.admin.updateUserById(a.user_id, { email: accEmail(n), email_confirm: true });
      await alog("rename", n, by, o + " → " + n); done.push([o, n]);
    }
    return { ok: true, done };
  }
  if (action === "remove" || action === "purge") {
    const refs = action === "purge" ? ((body.refs || []) as string[]) : [String(body.ref_id || "")];
    const done: string[] = [];
    for (const ref of refs.slice(0, 200)) {
      const { data: a } = await admin.from("v83_acc").select("user_id").eq("ref_id", ref).maybeSingle();
      if (a) { await admin.auth.admin.deleteUser(a.user_id); await alog("remove", ref, by); }
      done.push(ref);
    }
    return { ok: true, done };
  }
  const ref = String(body.ref_id || "");
  const { data: a0 } = await admin.from("v83_acc").select("*").eq("ref_id", ref).maybeSingle();
  let a = a0 as Acc | null;
  if (action === "reset") {
    const days = Math.min(Math.max(Number(body.days) || cfg.initDays, 1), 90);
    if (!a) {
      const r = await accAdmin("ensure", { days, items: [{ ref_id: ref }] }, me) as { items: { error?: string }[] };
      if (r.items?.[0]?.error) return { error: r.items[0].error };
      const { data } = await admin.from("v83_acc").select("*").eq("ref_id", ref).single(); a = data as Acc;
      const pw = await dec(a.init_enc!);
      return { ok: true, view: view(a), password: pw, expires: a.init_exp };
    }
    const pw = await freshPw();
    const up = await admin.auth.admin.updateUserById(a.user_id, { password: pw });
    if (up.error) return { error: "auth", detail: up.error.message };
    const exp = new Date(Date.now() + days * 864e5).toISOString();
    const { data } = await admin.from("v83_acc").update({ init_enc: await enc(pw), init_exp: exp, must_change: true, fails: 0, locked_until: null }).eq("user_id", a.user_id).select("*").single();
    await alog("reset", ref, by);
    return { ok: true, view: view(data as Acc), password: pw, expires: exp };
  }
  if (!a) return { error: "not_found" };
  if (action === "reveal") {
    if (!a.must_change) return { error: "gone" }; // كلمة اختارها صاحبها لا تُعرض أبداً
    if (!a.init_enc) return { error: "gone" };
    if (a.must_change && a.init_exp && Date.parse(a.init_exp) < Date.now()) return { error: "expired" };
    await alog("reveal", ref, by);
    return { ok: true, password: await dec(a.init_enc), expires: a.init_exp, current: !a.must_change };
  }
  if (action === "unlock") {
    const { data } = await admin.from("v83_acc").update({ fails: 0, locked_until: null }).eq("user_id", a.user_id).select("*").single();
    await alog("unlock", ref, by);
    return { ok: true, view: view(data as Acc) };
  }
  return { error: "fn_unavailable" };
}

async function accLogin(ident: string, password: string) {
  let ref = ident.replace(/\s+/g, ""); if(ref==="12026009") ref="12026008"; // v437 Yasin duplicate unified
  if (!/^\d+$/.test(ref) || !password) return { error: "bad" };
  // v450: settings (cached) + account + GoTrue sign-in all in parallel (pool waits overlap, not stack);
  // session tokens are only returned after lock/active/expiry checks below, exactly as before.
  const pub = createClient(URL_, ANON, { auth: { persistSession: false, autoRefreshToken: false } });
  const [cfg, accQ, signQ] = await Promise.all([settings(), admin.from("v83_acc").select("*").eq("ref_id", ref).maybeSingle(),
    pub.auth.signInWithPassword({ email: accEmail(ref), password })]);
  let a = accQ.data as Acc | null;
  // v115: الدخول بالرقم الأكاديمي لقيد آخر (برنامج سابق مثلاً) يوصل إلى حساب الطالب نفسه
  let aliased = false;
  if (!a) { const { data: al } = await admin.rpc("v61_alias", { ident: ref }); if (al && /^\d+$/.test(String(al))) { const r2 = await admin.from("v83_acc").select("*").eq("ref_id", String(al)).maybeSingle(); if (r2.data) { a = r2.data as Acc; ref = String(al); aliased = true; } } }
  if (!a) return { error: "bad" };
  if (a.locked_until && Date.parse(a.locked_until) > Date.now()) return { error: "locked", until: a.locked_until };
  const h = await holder(ref, a.role);
  if (!h || !h.active) { void alog("login_fail", ref, null, "inactive"); return { error: "bad" }; }
  if (a.must_change && a.init_enc && a.init_exp && Date.parse(a.init_exp) < Date.now()) return { error: "expired" };
  const { data, error } = aliased ? await pub.auth.signInWithPassword({ email: accEmail(ref), password }) : signQ;
  if (error || !data.session) {
    const fails = (a.fails || 0) + 1;
    if (fails >= cfg.maxFail) {
      const until = new Date(Date.now() + cfg.lockMin * 60e3).toISOString();
      await Promise.all([admin.from("v83_acc").update({ fails: 0, locked_until: until }).eq("user_id", a.user_id), alog("locked", ref, null, String(fails))]);
      return { error: "locked", until };
    }
    void Promise.all([admin.from("v83_acc").update({ fails }).eq("user_id", a.user_id), alog("login_fail", ref, null)]).catch(() => {});
    return { error: "bad", left: cfg.maxFail - fails };
  }
  let units: unknown = null;
  if (a.role === "staff") { try { const { data: m } = await admin.from("v51_members").select("data").eq("id", ref).maybeSingle(); const d = (m?.data || {}) as Record<string, unknown>; units = [d.unitId, ...((d.units as unknown[]) || [])].filter(Boolean); } catch { /* units optional */ } }
  // v448: bookkeeping must never block/timeout a successful login under pool pressure
  void Promise.all([
    admin.from("v83_acc").update({ fails: 0, locked_until: null, last_login: new Date().toISOString() }).eq("user_id", a.user_id),
    alog("login", ref, null),
  ]).catch(() => {});
  return { ok: true, session: { access_token: data.session.access_token, refresh_token: data.session.refresh_token }, role: a.role, ref_id: ref, must_change: !!a.must_change, idle: cfg.idleMin, units };
}

// v113: حماية كلمات المرور المسرَّبة (Have I Been Pwned بطريقة k-anonymity: لا يُرسل إلا أول 5 رموز من بصمة SHA-1)
async function pwned(password: string): Promise<number> {
  try {
    const h = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(password)))).map((x) => x.toString(16).padStart(2, "0")).join("").toUpperCase();
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 4000);
    const r = await fetch("https://api.pwnedpasswords.com/range/" + h.slice(0, 5), { headers: { "Add-Padding": "true", "User-Agent": "attamhid-accounts" }, signal: ctl.signal });
    clearTimeout(tm);
    if (!r.ok) return 0;
    const suf = h.slice(5);
    for (const line of (await r.text()).split("\n")) { const [s, c] = line.trim().split(":"); if (s === suf) return Number(c) || 0; }
  } catch { /* تعذّر الفحص: لا نمنع المستخدم */ }
  return 0;
}
async function accChange(uid: string, password: string) {
  if (!strong(password)) return { error: "weak" };
  if (await pwned(password) > 0) return { error: "pwned" };
  const { data: a } = await admin.from("v83_acc").select("ref_id,init_enc,must_change").eq("user_id", uid).maybeSingle();
  if (a?.must_change && a?.init_enc && (await dec(a.init_enc)) === password) return { error: "weak" };
  const up = await admin.auth.admin.updateUserById(uid, { password });
  if (up.error) return { error: "weak", detail: up.error.message };
  if (a) {
    // أمن: لا تُحفظ كلمة المرور التي اختارها صاحب الحساب؛ تُمحى النسخة المشفّرة فور تغييرها
    await admin.from("v83_acc").update({ init_enc: null, init_exp: null, must_change: false, changed_at: new Date().toISOString() }).eq("user_id", uid);
    await alog("pw_changed", a.ref_id, a.ref_id);
  }
  return { ok: true };
}

// ---------- رموز الاسترداد (الإدارة المركزية) ----------
async function rcGenerate(uid: string) {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const codes = Array.from({ length: 10 }, () => { const r = crypto.getRandomValues(new Uint32Array(8)); const s = Array.from(r, (x) => A[x % A.length]).join(""); return s.slice(0, 4) + "-" + s.slice(4); });
  await admin.from("v63_rc").delete().eq("user_id", uid);
  await admin.from("v63_rc").insert(await Promise.all(codes.map(async (c) => ({ user_id: uid, hash: await sha(c) }))));
  return { ok: true, codes };
}
async function rcStatus(uid: string) {
  const { count } = await admin.from("v63_rc").select("hash", { count: "exact", head: true }).eq("user_id", uid).is("used_at", null);
  return { ok: true, left: count || 0 };
}
async function rcUse(uid: string, code: string, keep: boolean) {
  const since = new Date(Date.now() - 3600e3).toISOString();
  const { count: f } = await admin.from("v63_rc_fail").select("at", { count: "exact", head: true }).eq("user_id", uid).gt("at", since);
  if ((f || 0) >= 5) return { error: "locked" };
  const norm = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const h = await sha(norm.slice(0, 4) + "-" + norm.slice(4));
  const { data } = await admin.from("v63_rc").select("hash").eq("user_id", uid).eq("hash", h).is("used_at", null).maybeSingle();
  if (!data) { await admin.from("v63_rc_fail").insert({ user_id: uid }); return { error: "bad" }; }
  await admin.from("v63_rc").update({ used_at: new Date().toISOString() }).eq("user_id", uid).eq("hash", h);
  if (!keep) {
    const { data: fl } = await admin.auth.admin.mfa.listFactors({ userId: uid });
    for (const x of fl?.factors || []) await admin.auth.admin.mfa.deleteFactor({ id: x.id, userId: uid });
  }
  const st = await rcStatus(uid);
  return { ok: true, left: st.left };
}

// =====================================================================
// v108 — قالب البريد على الخادم + إشعارات الطلاب + «نسيت كلمة المرور»
// =====================================================================
const NV = "#14284B", SV = "#9AA6AE", BG = "#EEF1F5";
const esc = (x: unknown) => String(x ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));
type Brand = { nameAr: string; nameEn: string; base: string; contact: string; logo: string };
let BRAND: Brand | null = null, BRAND_AT = 0;
async function brand(): Promise<Brand> {
  if (BRAND && Date.now() - BRAND_AT < 10 * 60e3) return BRAND;
  const [{ data: rows }, { data: hm }] = await Promise.all([
    admin.from("v51_settings").select("key,data").in("key", ["inst", "mailLogo108"]),
    admin.from("settings").select("data").eq("key", "home").maybeSingle(),
  ]);
  const g = (k: string) => ((rows || []).find((r) => r.key === k)?.data ?? null) as Record<string, unknown> | string | null;
  const inst = (g("inst") || {}) as Record<string, string>;
  const h = (hm?.data || {}) as Record<string, string>;
  let base = String(h.domain || "https://attamhid.com/").trim();
  if (!/^https:\/\//.test(base)) base = "https://attamhid.com/";
  if (!base.endsWith("/")) base += "/";
  const lg = g("mailLogo108");
  const logo = typeof lg === "string" ? lg : String((lg as Record<string, string> | null)?.png || "");
  BRAND = {
    nameAr: inst.nameAr || "معهد التمهيد",
    nameEn: inst.nameEn || "At Tamhid Institute",
    base, logo: /^[A-Za-z0-9+/=]{100,}$/.test(logo) ? logo : "",
    contact: [inst.addrAr, h.p1, h.p2, h.em].filter(Boolean).map((x) => esc(x)).join(" · "),
  };
  BRAND_AT = Date.now();
  return BRAND;
}
const P = (t: string, dir: "rtl" | "ltr") => t.split(/\n+/).filter((x) => x.trim()).map((x) =>
  `<p class="tx" dir="${dir}" style="margin:0 0 18px;font-size:16px;line-height:1.95;text-align:${dir === "rtl" ? "right" : "left"}">${esc(x)}</p>`).join("");
type Tpl = { subject: string; titleAr: string; titleEn: string; dearAr: string; dearEn: string; ar: string; en: string; extraAr?: string; extraEn?: string; btn?: { url: string; ar: string; en: string }; noteAr?: string; noteEn?: string; from?: [string, string] };
const FR = (t: Tpl): [string, string] => (t.from && t.from[0] && !/رئيس المعهد|President|Chairman/i.test(t.from.join(" ")) ? t.from : ["الإدارة العامة", "General Administration"]);
const D_REG: [string, string] = ["قسم القبول والتسجيل", "Admission and Registration Department"], D_FIN: [string, string] = ["الإدارة المالية", "Finance Department"], D_MED: [string, string] = ["الإعلام والتواصل", "Media and Communication"];
async function render(t: Tpl) {
  const B = await brand();
  const btn = t.btn ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0 30px"><tr><td align="center"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:${NV};border-radius:8px"><a href="${esc(t.btn.url)}" target="_blank" style="display:inline-block;padding:16px 36px;color:#ffffff;line-height:1.7;text-decoration:none;font-size:16px;font-weight:700;font-family:Tahoma,Arial,sans-serif"><span dir="rtl">${esc(t.btn.ar)}</span><br><span dir="ltr" style="font-size:14px;font-weight:600">${esc(t.btn.en)}</span></a></td></tr></table></td></tr></table>` : "";
  const note = (t.noteAr || t.noteEn) ? `<p class="tx mu" dir="rtl" style="margin:0 0 8px;font-size:12.5px;line-height:1.85;color:#4a5a70;text-align:right">${esc(t.noteAr || "")}</p><p class="tx mu" dir="ltr" style="margin:0;font-size:12.5px;line-height:1.85;color:#4a5a70;text-align:left">${esc(t.noteEn || "")}</p>` : "";
  const logo = B.logo ? `<td width="110" valign="middle"><img src="cid:logo64" alt="شعار معهد التمهيد / At Tamhid Institute logo" width="96" style="display:block;width:96px;height:auto;background:#fff;border-radius:6px;padding:4px"></td>` : "";
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>${esc(t.subject)}</title>` +
    `<style>@media (max-width:620px){.wrap{width:100%!important}.pad{padding:24px 20px!important}}@media (prefers-color-scheme:dark){.bg{background:#0B1322!important}.card{background:#141F33!important}.tx{color:#E6EBF2!important}.mu{color:#B9C3D0!important}.box{background:#1C2A42!important;border-color:#2C3E5C!important}.ft{background:#0F1828!important}}</style></head>` +
    `<body style="margin:0;padding:0;background:${BG}" class="bg"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BG}" class="bg"><tr><td align="center" style="padding:28px 10px">` +
    `<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;border-collapse:collapse;font-family:Tahoma,Arial,'Segoe UI',sans-serif;color:#16202E">` +
    `<tr><td style="background:${NV};padding:22px 26px;border-radius:10px 10px 0 0;border-bottom:3px solid ${SV}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${logo}` +
    `<td valign="middle" style="color:#fff;text-align:right" dir="rtl"><div style="font-size:17px;font-weight:700;line-height:1.7">${esc(B.nameAr)}</div><div dir="ltr" style="font-size:13px;line-height:1.7;color:#D7DDE6;text-align:right">${esc(B.nameEn)}</div></td></tr></table></td></tr>` +
    `<tr><td class="card pad" style="background:#ffffff;padding:34px 36px">` +
    `<h1 class="tx" style="margin:0 0 8px;font-size:23px;line-height:1.6;color:${NV};text-align:right" dir="rtl">${esc(t.titleAr)}</h1><div class="tx" dir="ltr" style="font-size:18px;line-height:1.6;color:${NV};text-align:left;margin:0 0 26px;font-weight:700">${esc(t.titleEn)}</div>` +
    `<p class="tx" dir="rtl" style="margin:0 0 16px;font-size:16px;line-height:1.85;font-weight:700;text-align:right">${esc(t.dearAr)}،</p>${P(t.ar, "rtl")}${t.extraAr || ""}` +
    btn +
    `<hr style="border:none;border-top:1px solid #D5DCE4;margin:28px 0">` +
    `<p class="tx" dir="ltr" style="margin:0 0 16px;font-size:16px;line-height:1.85;font-weight:700;text-align:left">${esc(t.dearEn)},</p>${P(t.en, "ltr")}${t.extraEn || ""}` +
    // v390: تباعد مريح (أسطر/فقرات/أقسام/زر) — v274: التذييل باسم الجهة المختصة (وإلا «الإدارة العامة») — لا يُذكر اسم شخص ولا رئيس المعهد
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:30px;border-top:2px solid #8A97A8"><tr><td dir="rtl" class="tx" style="text-align:right;padding-top:18px"><div style="font-size:15px;font-weight:700;line-height:1.85">${esc(FR(t)[0])}</div><div class="mu" style="font-size:13.5px;line-height:1.85;color:#4a5a70">${esc(B.nameAr)}</div></td></tr><tr><td dir="ltr" class="tx" style="text-align:left;padding-top:14px"><div style="font-size:15px;font-weight:700;line-height:1.85">${esc(FR(t)[1])}</div><div class="mu" style="font-size:13.5px;line-height:1.85;color:#4a5a70">${esc(B.nameEn)}</div></td></tr></table>` +
    `</td></tr><tr><td class="ft" style="background:#F6F8FA;padding:22px 26px;border-radius:0 0 10px 10px;border-top:1px solid #E1E6EC">${note}` +
    `<p class="tx mu" dir="rtl" style="margin:12px 0 6px;font-size:12.5px;line-height:1.85;color:#4a5a70;text-align:right">هذه رسالة آلية من معهد التمهيد، فلا تردّ عليها.</p><p class="tx mu" dir="ltr" style="margin:0;font-size:12.5px;line-height:1.85;color:#4a5a70;text-align:left">This is an automated message from At Tamhid Institute; please do not reply.</p>` +
    (B.contact ? `<p class="mu" style="margin:14px 0 0;font-size:12.5px;line-height:1.85;color:#4a5a70;text-align:center">${B.contact}</p>` : "") +
    `</td></tr></table></td></tr></table></body></html>`;
  const strip = (h: string) => h.replace(/<br>/g, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
  const text = [t.titleAr + " / " + t.titleEn, "", t.dearAr + "،", t.ar, strip(t.extraAr || ""), t.btn ? t.btn.ar + ": " + t.btn.url : "", "", "------------------------------", t.dearEn + ",", t.en, strip(t.extraEn || ""), t.btn ? t.btn.en + ": " + t.btn.url : "", "", FR(t)[0] + " — " + B.nameAr, FR(t)[1] + " — " + B.nameEn, "", t.noteAr || "", t.noteEn || ""].join("\n");
  const attachments: Att[] = B.logo ? [{ filename: "logo.png", content: B.logo, content_type: "image/png", content_id: "logo64" }] : [];
  return { html, text, attachments };
}
async function sendLogged(type: string, ref: string, to: string, t: Tpl, by: string | null = null, extra: Att[] = []) {
  const { html, text, attachments } = await render(t);
  const payload = { to, subject: t.subject, html, text, attachments: [...attachments, ...extra], from_name: FR(t)[1] + " — At Tamhid Institute" };
  const { data: row } = await admin.from("v63_mail_log").insert({ type, ref_id: ref, to_addr: to, subject: t.subject.slice(0, 300), by_user: by, payload, attempts: 1 }).select("id").single();
  try {
    const { via, id } = await deliver(payload);
    if (row) await admin.from("v63_mail_log").update({ status: "sent", msg_id: id || null, sent_at: new Date().toISOString(), payload: null, error: via === "resend" ? null : "via gmail" }).eq("id", row.id);
    return { ok: true, id: row?.id };
  } catch (e) {
    const msg = String((e as Error)?.message || e).slice(0, 500);
    if (row) await admin.from("v63_mail_log").update({ status: "failed", error: msg }).eq("id", row.id);
    return { ok: false, id: row?.id, error: msg };
  }
}
type Person = { id: string; email: string; name: string; nameEn: string; f: boolean };
function termTpl(p: Person, data: Record<string, any>, sd: Record<string, any>, cName: (id: string) => { ar: string; en: string; code: string }, portal: (id: string) => string, BG: string): Tpl {
      // v272: رسالة واحدة عند نشر نتائج الفصل: الفصل ومقرراته ودرجاته والمعدل الفصلي والتراكمي
      const dd = (data || {}) as Record<string, any>, sm = (dd.sum || {}) as Record<string, any>;
      const tn = String(dd.tn || dd.term || ""), tnEn = String(dd.tnEn || tn);
      const G = ((sd.gr || {}) as Record<string, any>);
      const list: Array<Record<string, any>> = Array.isArray(sm.rows) && sm.rows.length ? sm.rows : (Array.isArray(dd.cids) ? dd.cids : []).map((c: string) => ({ id: c, score: G[c]?.score, gl: G[c]?.gl }));
      const td = (x: string, al: string, b = false) => `<td class="tx" style="padding:7px 10px;border-bottom:1px solid #E1E6EC;text-align:${al}${b ? ";font-weight:700" : ""}">${x}</td>`;
      const th = (x: string, al: string) => `<th class="tx" style="padding:8px 10px;text-align:${al};font-size:14px">${x}</th>`;
      const tbl = (lang: "ar" | "en") => { const ar = lang === "ar", al = ar ? "right" : "left";
        const body = list.map((x) => { const c = cName(String(x.id || "")); const nm = ar ? String(x.name || c.ar) : String(x.nameEn || c.en); const code = String(x.code || c.code || "");
          return `<tr>${td(esc((code ? code + " — " : "") + nm), al)}${td(esc(x.hrs ?? ""), "center")}${td(`<span dir="ltr">${esc(x.score ?? "")}</span>`, "center", true)}${td(esc(ar ? (x.gl ?? "") : (x.glEn || x.gl || "")), "center")}</tr>`; }).join("");
        return `<table role="presentation" class="box" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:4px 0 14px;background:${BG};border:1px solid #D5DCE4;border-radius:8px" dir="${ar ? "rtl" : "ltr"}"><tr>${th(ar ? "المقرر" : "Course", al)}${th(ar ? "الساعات" : "Credits", "center")}${th(ar ? "الدرجة" : "Score", "center")}${th(ar ? "التقدير" : "Grade", "center")}</tr>${body}</table>`; };
      const gbox = (lang: "ar" | "en") => { const ar = lang === "ar"; const it = (k: string, v: unknown) => v == null || v === "" ? "" : `<p class="tx" style="margin:0 0 4px;font-size:15px">${esc(k)}: <b dir="ltr">${esc(v)}</b></p>`;
        return `<div class="box" dir="${ar ? "rtl" : "ltr"}" style="background:${BG};border:1px solid #D5DCE4;border-radius:8px;padding:12px 14px;margin:0 0 14px;text-align:${ar ? "right" : "left"}">${it(ar ? "المعدل الفصلي" : "Semester GPA", sm.tg)}${it(ar ? "ساعات الفصل" : "Semester credits", sm.th)}${it(ar ? "المعدل التراكمي" : "Cumulative GPA", sm.cg)}${it(ar ? "الساعات المحتسبة تراكمياً" : "Cumulative credits", sm.ch)}${it(ar ? "التقدير العام" : "Overall standing", ar ? sm.cgl : (sm.cglEn || sm.cgl))}</div>`; };
      return { subject: "نتائج الفصل الدراسي " + tn + " — معهد التمهيد / Semester Results " + tnEn + " — At Tamhid", titleAr: "نتائج الفصل الدراسي", titleEn: "Semester Results", dearAr: dearA(p, "student"), dearEn: dearE(p),
        ar: `اعتُمدت نتائج الفصل الدراسي (${tn}) ونُشرت، واحتُسب معدلكم الفصلي والتراكمي. وهذه نتائجكم في مقررات الفصل:`, extraAr: tbl("ar") + gbox("ar") + P("تجدون نتائجكم وسجلكم الأكاديمي كاملاً في «الخدمات الذاتية للطلاب والطالبات» تحت «درجاتي».", "rtl"),
        en: `The results of the semester (${tnEn}) have been approved and published, and your semester and cumulative GPA calculated. Your results in the semester's courses:`, extraEn: tbl("en") + gbox("en") + P("Your results and full academic record are in the Student Self-Service under “My grades”.", "ltr"),
        btn: { url: portal(p.id), ar: "عرض نتائجي في البوابة", en: "View my results in the portal" }, from: D_REG };
}
function person(id: string, d: Record<string, unknown>): Person {
  const sx = String(d.sex || d.gender || "").toLowerCase();
  return { id, email: String(d.email || "").trim(), name: String(d.name || ""), nameEn: nameEn274(String(d.nameEn || ""), String(d.name || "")), f: /أنثى|female|^f$|انثى/.test(sx) };
}
const dearA = (p: Person, kind: string) => (kind === "student" ? (p.f ? "عزيزتي الطالبة " : "عزيزي الطالب ") : (p.f ? "المكرمة الأستاذة " : "المكرم الأستاذ ")) + p.name;
const dearE = (p: Person) => "Dear " + p.nameEn;
function fmtDate(d: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(d || "");
  if (!m) return d || "";
  return `${m[1]}-${m[2]}-${m[3]}` + (m[4] ? ` ${m[4]}:${m[5]}` : "");
}

// ---------- إشعارات الطلاب ----------
async function notifyRun() {
  if (!ON) return { error: "mail_off" };
  const { data: q } = await admin.from("v108_notify").select("*").eq("status", "pending").lt("tries", 5).order("id").limit(300);
  if (!q || !q.length) return { sent: 0, failed: 0 };
  // v113: إشعارات الأقسام وإدارة القبول والمدرّسين والتقرير اليومي — تُعالَج منفصلة عن إشعارات الطلاب
  const SK = ["app_new", "app_pre", "teach", "daily", "reg_pend", "risk", "alumni", "backup", "msg"];
  const sq = q.filter((r) => SK.includes(r.kind));
  const staffRes = sq.length ? await staffRun(sq) : null;
  q.splice(0, q.length, ...q.filter((r) => !SK.includes(r.kind)));
  if (!q.length) return { sent: 0, failed: 0, staff: staffRes };
  const B = await brand();
  const refs = [...new Set(q.map((r) => r.ref_id))];
  const { data: st } = await admin.from("students").select("id,data").in("id", refs);
  const S = new Map<string, Record<string, unknown>>((st || []).map((r) => [r.id, r.data as Record<string, unknown>]));
  const cids = [...new Set([...q.filter((r) => r.kind === "grade").map((r) => String(r.data?.course || "")), ...q.filter((r) => r.kind === "term").flatMap((r) => (Array.isArray(r.data?.cids) ? r.data.cids : []).map(String))])];
  const exIds = [...new Set(q.filter((r) => r.kind === "exam").map((r) => String(r.data?.exam || "")))];
  const nwIds = [...new Set(q.filter((r) => r.kind === "news").map((r) => String(r.data?.news || "")))];
  const { data: ex } = exIds.length ? await admin.from("exams").select("id,data").in("id", exIds) : { data: [] };
  const EX = new Map<string, Record<string, unknown>>((ex || []).map((r) => [String(r.id), r.data as Record<string, unknown>]));
  const allC = [...cids, ...[...EX.values()].map((d) => String((d as Record<string, unknown>).courseId || ""))].filter(Boolean);
  const { data: cr } = allC.length ? await admin.from("v51_program_courses").select("id,data").in("id", allC) : { data: [] };
  const C = new Map<string, Record<string, unknown>>((cr || []).map((r) => [String(r.id), r.data as Record<string, unknown>]));
  const { data: nw } = nwIds.length ? await admin.from("news").select("id,data").in("id", nwIds) : { data: [] };
  const NW = new Map<string, Record<string, unknown>>((nw || []).map((r) => [String(r.id), r.data as Record<string, unknown>]));
  const cName = (id: string) => { const c = (C.get(id) || {}) as Record<string, unknown>; return { ar: String(c.name || id), en: String(c.nameEn || c.name || id), code: String(c.code || "") }; };
  const done = async (ids: number[], ok: boolean, mailId?: number, err?: string, skip = false) => {
    for (const id of ids) {
      const r = q.find((x) => x.id === id)!;
      await admin.from("v108_notify").update(skip ? { status: "skipped", error: err || null } : ok ? { status: "sent", sent_at: new Date().toISOString(), mail_id: mailId || null, error: null } : { tries: r.tries + 1, error: err || null, status: r.tries + 1 >= 5 ? "failed" : "pending" }).eq("id", id);
    }
  };
  // تجميع: كل درجات الطالب في رسالة واحدة؛ الإعلان والاختبار رسالة لكل منهما
  const groups = new Map<string, typeof q>();
  for (const r of q) { const g = r.kind === "grade" ? `grade:${r.ref_id}` : `${r.kind}:${r.id}`; if (!groups.has(g)) groups.set(g, []); groups.get(g)!.push(r); }
  let sent = 0, failed = 0, skipped = 0;
  const portal = (id: string) => B.base + "?p=" + encodeURIComponent(id);
  for (const [, rows] of groups) {
    const r0 = rows[0], d = S.get(r0.ref_id);
    const ids = rows.map((r) => r.id as number);
    if (!d || !EMAIL.test(String(d.email || "")) || d.deleted) { await done(ids, false, 0, "no_email", true); skipped++; continue; }
    const p = person(r0.ref_id, d);
    let t: Tpl | null = null;
    if (r0.kind === "grade") {
      const rowsH = (lang: "ar" | "en") => rows.map((r) => { const c = cName(String(r.data?.course || "")); const gl = String(r.data?.gl || ""); return `<tr><td class="tx" style="padding:7px 10px;border-bottom:1px solid #E1E6EC;text-align:${lang === "ar" ? "right" : "left"}" dir="${lang === "ar" ? "rtl" : "ltr"}">${esc(c.code ? c.code + " — " : "")}${esc(lang === "ar" ? c.ar : c.en)}</td><td class="tx" style="padding:7px 10px;border-bottom:1px solid #E1E6EC;text-align:center;font-weight:700" dir="ltr">${esc(r.data?.score ?? "")}</td>${lang === "ar" ? `<td class="tx" style="padding:7px 10px;border-bottom:1px solid #E1E6EC;text-align:center">${esc(gl)}</td>` : ""}</tr>`; }).join("");
      const tbl = (lang: "ar" | "en") => `<table role="presentation" class="box" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:4px 0 14px;background:${BG};border:1px solid #D5DCE4;border-radius:8px" dir="${lang === "ar" ? "rtl" : "ltr"}"><tr><th class="tx" style="padding:8px 10px;text-align:${lang === "ar" ? "right" : "left"};font-size:14px">${lang === "ar" ? "المقرر" : "Course"}</th><th class="tx" style="padding:8px 10px;font-size:14px">${lang === "ar" ? "الدرجة" : "Score"}</th>${lang === "ar" ? `<th class="tx" style="padding:8px 10px;font-size:14px">التقدير</th>` : ""}</tr>${rowsH(lang)}</table>`;
      t = { subject: "رصد درجات جديدة — معهد التمهيد / New Grades Posted — At Tamhid", titleAr: "رُصدت لكم درجات جديدة", titleEn: "New Grades Posted", dearAr: dearA(p, "student"), dearEn: dearE(p),
        ar: `رُصدت في سجلكم الأكاديمي ${rows.length === 1 ? "درجة جديدة" : rows.length + " درجات جديدة"}، وهذه تفاصيلها:`, extraAr: tbl("ar") + P("يمكنكم الاطلاع على سجلكم كاملاً ومعدلكم في البوابة.", "rtl"),
        en: `${rows.length === 1 ? "A new grade has" : rows.length + " new grades have"} been posted to your academic record:`, extraEn: tbl("en") + P("You can view your full record and GPA in the portal.", "ltr"),
        btn: { url: portal(p.id), ar: "عرض درجاتي في البوابة", en: "View my grades in the portal" }, from: D_REG };
    } else if (r0.kind === "term") {
      // v274: القالب في termTpl (يُستعمل أيضاً في النماذج)
      t = termTpl(p, r0.data || {}, d as Record<string, any>, cName, portal, BG);
    } else if (r0.kind === "news") {
      const n = NW.get(String(r0.data?.news || ""));
      if (!n) { await done(ids, false, 0, "news_gone", true); skipped++; continue; }
      const title = String(n.title || ""), body = String(n.body || "").slice(0, 1500);
      t = { subject: "إعلان جديد — معهد التمهيد / New Announcement — At Tamhid: " + title.slice(0, 120), titleAr: "إعلان جديد من المعهد", titleEn: "New Announcement", dearAr: dearA(p, "student"), dearEn: dearE(p),
        ar: "نشر المعهد إعلاناً جديداً:", extraAr: `<div class="box" dir="rtl" style="background:${BG};border:1px solid #D5DCE4;border-radius:8px;padding:12px 14px;margin:0 0 14px;text-align:right"><p class="tx" style="margin:0 0 6px;font-size:17px;font-weight:700">${esc(title)}</p>${n.ev ? `<p class="tx mu" style="margin:0 0 6px;font-size:14px;color:#4a5a70">الموعد: <b dir="ltr">${esc(fmtDate(String(n.ev)))}</b></p>` : ""}${P(body, "rtl")}</div>`,
        en: "The Institute has published a new announcement (in Arabic above). Details are on the website.",
        btn: { url: B.base + "#/news", ar: "قراءة الإعلان في الموقع", en: "Read it on the website" }, from: D_MED };
    } else if (r0.kind === "exam") {
      const e = EX.get(String(r0.data?.exam || ""));
      if (!e) { await done(ids, false, 0, "exam_gone", true); skipped++; continue; }
      const c = cName(String(e.courseId || "")), when = fmtDate(String(e.date || "")), mins = Number(e.min) || 0;
      const box = (lang: "ar" | "en") => `<div class="box" dir="${lang === "ar" ? "rtl" : "ltr"}" style="background:${BG};border:1px solid #D5DCE4;border-radius:8px;padding:12px 14px;margin:0 0 14px;text-align:${lang === "ar" ? "right" : "left"}"><p class="tx" style="margin:0 0 6px;font-size:16px;font-weight:700">${esc(lang === "ar" ? String(e.title || c.ar) : String(e.titleEn || "Exam: " + c.en))}</p><p class="tx" style="margin:0;font-size:15px">${lang === "ar" ? "الموعد (بتوقيت مكة المكرمة): " : "Time (Makkah time, UTC+3): "}<b dir="ltr">${esc(when)}</b>${mins ? (lang === "ar" ? " · المدة: " + mins + " دقيقة" : " · Duration: " + mins + " min") : ""}</p></div>`;
      t = { subject: "تذكير بموعد اختبار — معهد التمهيد / Exam Reminder — At Tamhid", titleAr: "تذكير بموعد الاختبار", titleEn: "Exam Reminder", dearAr: dearA(p, "student"), dearEn: dearE(p),
        ar: "نذكّركم بموعد الاختبار القادم:", extraAr: box("ar") + P("يُفتح الاختبار في البوابة عند موعده. تأكدوا من اتصالكم بالإنترنت قبل البدء.", "rtl"),
        en: "This is a reminder of your upcoming exam:", extraEn: box("en") + P("The exam opens in the portal at its scheduled time. Please check your internet connection before you start.", "ltr"),
        btn: { url: portal(p.id), ar: "الدخول إلى البوابة", en: "Sign in to the portal" }, from: D_REG };
    }
    if (!t) { await done(ids, false, 0, "unknown", true); skipped++; continue; }
    const r = await sendLogged("notify_" + r0.kind, p.id, p.email, t);
    if (r.ok) { await done(ids, true, r.id); sent++; } else { await done(ids, false, 0, r.error); failed++; }
  }
  return { sent, failed, skipped, staff: staffRes };
}

// ---------- v113: إشعارات الأقسام وإدارة القبول والمدرّسين + التقرير اليومي ----------
const emails = (v: unknown): string[] => (Array.isArray(v) ? v : String(v || "").split(/[,;\s،]+/)).map((x) => String(x).trim().toLowerCase()).filter((x) => EMAIL.test(x));
async function staffRun(q: Array<Record<string, any>>) {
  const B = await brand();
  const { data: cfgRaw } = await admin.rpc("v108_ncfg");
  const cfg = (cfgRaw || {}) as Record<string, unknown>;
  const { data: hm } = await admin.from("settings").select("data").eq("key", "home").maybeSingle();
  const central = emails(cfg.reportTo).length ? emails(cfg.reportTo) : emails((hm?.data as Record<string, unknown> | null)?.em);
  const { data: un } = await admin.from("v51_units").select("id,data");
  const U = new Map<string, Record<string, unknown>>((un || []).map((r) => [r.id, r.data as Record<string, unknown>]));
  const { data: mem } = await admin.from("v51_members").select("id,data");
  const unitMails = (u: string) => {
    const d = U.get(u) || {};
    const fromMembers = (mem || []).map((m) => m.data as Record<string, unknown>).filter((m) => m && !m.deleted && m.active !== 0 && m.active !== false && (m.unitId === u || ((m.units as string[]) || []).includes(u))).flatMap((m) => emails(m.email));
    return [...new Set([...emails(d.notifyEmail), ...fromMembers])];
  };
  const admMails = () => { const a = [...new Set([...emails(cfg.admEmail), ...unitMails("u-adm")])]; return a.length ? a : central; };
  const pids = [...new Set(q.map((r) => String(r.data?.prog || "")).concat(q.filter((r) => r.kind === "teach").map((r) => (/^P\d+-(\d{4})-/.exec(String(r.data?.course || "")) || [, "1000"])[1] as string)).filter(Boolean))];
  const { data: pr } = pids.length ? await admin.from("programs").select("id,data").in("id", pids) : { data: [] };
  const PR = new Map<string, Record<string, any>>((pr || []).map((r) => [String(r.id), r.data as Record<string, any>]));
  const pn = (id: string) => { const p = PR.get(id) || {}; return { ar: String(p.name || id || "—"), en: String(p.eng?.nameEn || p.nameEn || p.name || id || "—") }; };
  const un2 = (u: string) => { const d = U.get(u) || {}; return { ar: String(d.nameAr || ""), en: String(d.nameEn || d.nameAr || "") }; };
  const fin = async (r: Record<string, any>, st: "sent" | "skipped" | "fail", err = "", mid = 0) => {
    await admin.from("v108_notify").update(st === "sent" ? { status: "sent", sent_at: new Date().toISOString(), mail_id: mid || null, error: null } : st === "skipped" ? { status: "skipped", error: err } : { tries: r.tries + 1, error: err, status: r.tries + 1 >= 5 ? "failed" : "pending" }).eq("id", r.id);
  };
  const adminUrl = B.base + "#/admin";
  const card = (rows: Array<[string, string]>, dir: "rtl" | "ltr") => `<table role="presentation" class="box" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:4px 0 14px;background:${BG};border:1px solid #D5DCE4;border-radius:8px" dir="${dir}">` +
    rows.map(([k, v]) => `<tr><td class="tx mu" style="padding:7px 12px;border-bottom:1px solid #E1E6EC;color:#4a5a70;font-size:14px;width:42%;text-align:${dir === "rtl" ? "right" : "left"}">${esc(k)}</td><td class="tx" style="padding:7px 12px;border-bottom:1px solid #E1E6EC;font-size:15px;font-weight:700;text-align:${dir === "rtl" ? "right" : "left"}">${esc(v)}</td></tr>`).join("") + `</table>`;
  let sent = 0, failed = 0, skipped = 0;
  for (const r of q) {
    let to: string[] = [], t: Tpl | null = null;
    const p = pn(String(r.data?.prog || "")), u = un2(String(r.data?.unit || ""));
    if (r.kind === "app_new" || r.kind === "app_pre") {
      const pre = r.kind === "app_pre";
      to = pre ? admMails() : [...new Set([...unitMails(String(r.data?.unit || "")), ...admMails()])];
      if (!pre && !unitMails(String(r.data?.unit || "")).length) to = [...new Set([...to, ...central])];
      const rowsA: Array<[string, string]> = [["رقم الطلب", String(r.ref_id)], ["المتقدم", String(r.data?.name || "—")], ["البرنامج", p.ar], ["القسم", u.ar || "—"]];
      const rowsE: Array<[string, string]> = [["Application", String(r.ref_id)], ["Applicant", String(r.data?.name || "—")], ["Programme", p.en], ["Department", u.en || "—"]];
      t = pre ? { subject: `قبول مبدئي بانتظار القرار النهائي — ${r.ref_id} / Provisional Acceptance Awaiting Final Decision`, titleAr: "قبول مبدئي من القسم", titleEn: "Provisional Acceptance by the Department", dearAr: "قسم القبول والتسجيل", dearEn: "Admission and Registration Office",
          ar: "قبل القسم الأكاديمي الطلب التالي قبولاً مبدئياً، وهو الآن بانتظار مراجعة الملف والقرار النهائي من قسم القبول والتسجيل:", extraAr: card(rowsA, "rtl"),
          en: "The academic department has provisionally accepted the following application. It now awaits file review and the final decision by the Admission and Registration Office:", extraEn: card(rowsE, "ltr"),
          btn: { url: adminUrl, ar: "فتح الطلب في بوابة الإدارة", en: "Open it in the admin portal" } }
        : { subject: `طلب تسجيل جديد — ${p.ar} / New Application — ${p.en}`, titleAr: "طلب تسجيل جديد", titleEn: "New Application", dearAr: "رئاسة القسم وقسم القبول والتسجيل", dearEn: "Head of Department and Admission Office",
          ar: "وصل طلب تسجيل جديد، وهو الآن لدى القسم للمراجعة الأولية والقبول المبدئي:", extraAr: card(rowsA, "rtl"),
          en: "A new application has arrived and is now with the department for initial review and provisional acceptance:", extraEn: card(rowsE, "ltr"),
          btn: { url: adminUrl, ar: "مراجعة الطلب", en: "Review the application" } };
    } else if (r.kind === "teach") {
      const { data: f } = await admin.from("faculty").select("id,data").eq("id", String(r.ref_id)).maybeSingle();
      const fd = (f?.data || {}) as Record<string, unknown>;
      if (!f || fd.deleted || !EMAIL.test(String(fd.email || ""))) { await fin(r, "skipped", "no_email"); skipped++; continue; }
      const { data: c } = await admin.from("v51_program_courses").select("data").eq("id", String(r.data?.course || "")).maybeSingle();
      const cd = (c?.data || {}) as Record<string, unknown>;
      const pid = (/^P\d+-(\d{4})-/.exec(String(r.data?.course || "")) || [, "1000"])[1] as string, pp = pn(pid);
      const per = person(String(r.ref_id), fd);
      to = [per.email];
      t = { subject: `تكليف بتدريس مقرر — ${String(cd.name || "")} / Course Teaching Assignment`, titleAr: "تكليف بتدريس مقرر", titleEn: "Course Teaching Assignment", dearAr: dearA(per, "staff"), dearEn: dearE(per),
        ar: "كُلِّفتم بتدريس المقرر التالي:", extraAr: card([["المقرر", String(cd.name || "—")], ["الرمز", String(cd.code || "—")], ["البرنامج", pp.ar], ["الساعات", String(cd.hrs || "—")]], "rtl") + P("تجدون المقرر وطلابه واختباراته في «الخدمات الذاتية لأعضاء هيئة التدريس».", "rtl"),
        en: "You have been assigned to teach the following course:", extraEn: card([["Course", String(cd.nameEn || cd.name || "—")], ["Code", String(cd.codeEn || cd.code || "—")], ["Programme", pp.en], ["Credit hours", String(cd.hrs || "—")]], "ltr") + P("You will find the course, its students and exams in Faculty Self-Service.", "ltr"),
        btn: { url: B.base + "?p=" + encodeURIComponent(per.id), ar: "الدخول إلى «الخدمات الذاتية لأعضاء هيئة التدريس»", en: "Sign in to Faculty Self-Service" } };
    } else if (r.kind === "daily" || r.kind === "weekly" || r.kind === "monthly") {
      // v263: التقارير اليومية والأسبوعية والشهرية — الحسابات المالية من تأكيدات الدفع وحدها (المبلغ المؤكَّد فقط)
      to = central;
      const per = r.kind as "daily" | "weekly" | "monthly";
      const d = (r.data || {}) as Record<string, any>, n = (k: string) => String(d[k] ?? 0);
      const lb = d.last_backup ? fmtDate(new Date(new Date(d.last_backup).getTime() + 3 * 3600e3).toISOString()) : "—";
      const byP = (d.by_prog || []) as Array<{ prog: string; n: number }>;
      const pA = byP.length ? byP.map((x) => `${pn(String(x.prog)).ar}: ${x.n}`).join(" · ") : "—", pE = byP.length ? byP.map((x) => `${pn(String(x.prog)).en}: ${x.n}`).join(" · ") : "—";
      const F = (d.fin || {}) as Record<string, any>;
      const num = (x: unknown) => Number(x || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });
      const tot = (L: Array<Record<string, any>>) => L && L.length ? L.map((x) => `${num(x.amount)} ${x.cur}`).join(" + ") : "0";
      const cnt = (L: Array<Record<string, any>>) => String((L || []).reduce((a, x) => a + Number(x.n || 0), 0));
      const split = (L: Array<Record<string, any>>, ar: boolean) => (L || []).map((x) => [x.plt ? `${ar ? "تحديد المستوى" : "Placement test"} ${num(x.plt)}` : "", x.sem ? `${ar ? "رسوم الفصول" : "Semester fees"} ${num(x.sem)}` : "", x.other ? `${ar ? "أخرى" : "Other"} ${num(x.other)}` : ""].filter(Boolean).join(" · ") + ` ${x.cur}`).join(" | ") || "—";
      const items = (F.items || []) as Array<Record<string, any>>, day = (F.day || []) as Array<Record<string, any>>, wk = (F.week || []) as Array<Record<string, any>>, mon = (F.month || []) as Array<Record<string, any>>, all = (F.all || []) as Array<Record<string, any>>;
      const pc = (d.pconf || day) as Array<Record<string, any>>;
      const kAr: Record<string, string> = { plt: "رسوم اختبار تحديد المستوى", sem: "رسوم فصل دراسي", other: "مبلغ آخر" }, kEn: Record<string, string> = { plt: "Placement test fee", sem: "Semester fee", other: "Other" };
      const hd = (t: string, dir: "rtl" | "ltr") => `<p class="tx" dir="${dir}" style="margin:6px 0 8px;font-size:17px;font-weight:700;color:#0B1F3A;text-align:${dir === "rtl" ? "right" : "left"}">${esc(t)}</p>`;
      const PA = per === "daily" ? "آخر 24 ساعة" : per === "weekly" ? "الأسبوع" : "الشهر", PE = per === "daily" ? "last 24 hours" : per === "weekly" ? "this week" : "this month";
      const finAr = hd("الحسابات المالية (من تأكيدات الدفع)", "rtl") +
        (per === "daily" ? (items.length ? card(items.map((x, i) => [`${i + 1}. ${x.rec} — ${x.name || "—"}`, `${num(x.amount)} ${x.cur} · ${kAr[String(x.kind)] || kAr.other}`] as [string, string]), "rtl") : P("لم يُؤكَّد أي دفع خلال آخر 24 ساعة.", "rtl")) : "") +
        card([[`مدفوعات مؤكَّدة — ${PA}`, cnt(pc)], [`مجموع المؤكَّد — ${PA}`, tot(pc)], ["تفصيله", split(pc, true)], ...(per === "daily" ? [["مجموع آخر 7 أيام", tot(wk)] as [string, string]] : []), ...(per !== "monthly" ? [["مجموع الشهر الجاري", tot(mon)] as [string, string]] : []), ["الإجمالي التراكمي المؤكَّد", tot(all)], ["تفصيل الإجمالي", split(all, true)], ["عدد المدفوعات المؤكَّدة التراكمي", cnt(all)], ["مدفوعات بانتظار التأكيد", `${cnt(F.claimed)} — ${tot(F.claimed)}`], ["مستحقات لم تُدفع بعد", `${cnt(F.due)} — ${tot(F.due)}`], ["المنح والإعفاءات المطبَّقة", tot(F.disc)]], "rtl");
      const finEn = hd("Finance (from payment confirmations)", "ltr") +
        (per === "daily" ? (items.length ? card(items.map((x, i) => [`${i + 1}. ${x.rec} — ${x.name || "—"}`, `${num(x.amount)} ${x.cur} · ${kEn[String(x.kind)] || kEn.other}`] as [string, string]), "ltr") : P("No payment was confirmed in the last 24 hours.", "ltr")) : "") +
        card([[`Confirmed payments — ${PE}`, cnt(pc)], [`Confirmed total — ${PE}`, tot(pc)], ["Breakdown", split(pc, false)], ...(per === "daily" ? [["Total, last 7 days", tot(wk)] as [string, string]] : []), ...(per !== "monthly" ? [["Total, current month", tot(mon)] as [string, string]] : []), ["Cumulative confirmed total", tot(all)], ["Cumulative breakdown", split(all, false)], ["Cumulative confirmed payments", cnt(all)], ["Payments awaiting confirmation", `${cnt(F.claimed)} — ${tot(F.claimed)}`], ["Unpaid dues", `${cnt(F.due)} — ${tot(F.due)}`], ["Scholarships and waivers applied", tot(F.disc)]], "ltr");
      // v267: اكتمال البيانات الأساسية (أعداد فقط) وأخطاء الواجهة — ضمن التقرير الواحد
      const IK: Record<string, [string, string]> = { student: ["الطلاب", "Students"], faculty: ["أعضاء هيئة التدريس", "Faculty members"], staff: ["الموظفون", "Staff"], part: ["مشاركو البرامج القصيرة", "Short-programme participants"], trainer: ["المدربون", "Trainers"] };
      const IR = ((d.idn || {}).rows || {}) as Record<string, { n: number; miss: number }>;
      const ikeys = Object.keys(IR);
      const idnAr = ikeys.length ? hd("اكتمال البيانات الأساسية", "rtl") + card(ikeys.map((k) => [(IK[k] || [k, k])[0], `${num(IR[k].n)} — ناقصو البيانات: ${num(IR[k].miss)}`] as [string, string]), "rtl") : "";
      const idnEn = ikeys.length ? hd("Core data completeness", "ltr") + card(ikeys.map((k) => [(IK[k] || [k, k])[1], `${num(IR[k].n)} — incomplete: ${num(IR[k].miss)}`] as [string, string]), "ltr") : "";
      // v291: التدريب الميداني ومشروع التخرج، والعناوين الموقوفة، وتذكير شروط الأهلية (أعداد فقط)
      const FTd = (d.ft || null) as Record<string, any> | null;
      const STL: Record<string, [string, string]> = { draft: ["مسودة", "Draft"], applied: ["مقدَّم", "Applied"], pending: ["بانتظار الاعتماد", "Pending"], approved: ["معتمد", "Approved"], running: ["جارٍ", "In progress"], mid: ["منتصف التدريب", "Mid-point"], suspended: ["موقوف", "Suspended"], closed: ["منتهٍ", "Closed"], failed: ["غير مجتاز", "Not passed"], proposed: ["مقترح", "Proposed"], revise: ["بانتظار التعديل", "Revisions"], final: ["التقرير النهائي", "Final report"], final_ok: ["معتمد نهائياً", "Final approved"], archived: ["مؤرشف", "Archived"], rejected: ["مرفوض", "Rejected"], accepted: ["مقبول", "Accepted"], stopped: ["متوقف", "Stopped"], returned: ["معاد للتعديل", "Returned"], done: ["مكتمل", "Done"], draft_final: ["مسودة التقرير النهائي", "Final draft"], evaluated: ["مُقيَّم", "Evaluated"], inprogress: ["قيد التنفيذ", "In progress"], letter: ["صدر خطاب التوجيه", "Letter issued"], listed: ["مدرج", "Listed"], plan_ok: ["الخطة معتمدة", "Plan approved"], started: ["باشر", "Started"], submitted: ["مُسلَّم", "Submitted"], withdrawn: ["منسحب", "Withdrawn"] };
      const stl = (o: Record<string, number>, ar: boolean) => { const k = Object.keys(o || {}); return k.length ? k.map((s) => `${(STL[s] || [s, s])[ar ? 0 : 1]}: ${num(o[s])}`).join(" · ") : (ar ? "لا شيء" : "None"); };
      const ftAr = FTd ? hd("التدريب الميداني ومشروع التخرج", "rtl") + card([["الطلاب المؤهلون للتدريب الآن", num(FTd.elig)], ["ملفات التدريب حسب الحالة", stl(FTd.tr, true)], ["مشاريع التخرج حسب الحالة", stl(FTd.gp, true)], ["فرص تدريب منشورة", num(FTd.opp)], [`ملفات جديدة — ${PA}`, num(FTd.new)], [`نماذج صادرة — ${PA}`, num(FTd.docs)]], "rtl") : "";
      const ftEn = FTd ? hd("Field training & graduation project", "ltr") + card([["Students eligible for training now", num(FTd.elig)], ["Training files by status", stl(FTd.tr, false)], ["Graduation projects by status", stl(FTd.gp, false)], ["Published training opportunities", num(FTd.opp)], [`New files — ${PE}`, num(FTd.new)], [`Forms issued — ${PE}`, num(FTd.docs)]], "ltr") : "";
      // v326: اختبار تحديد المستوى (أعداد فقط) — بدل رسالة لكل تسجيل
      const PL = (d.plt325 || null) as Record<string, any> | null;
      const plAr = PL ? hd("اختبار تحديد المستوى", "rtl") + card([[`تسجيلات جديدة — ${PA}`, num(PL.new)], [`مشاركون (أدّوا الاختبار) — ${PA}`, num(PL.part)], [`غائبون عن موعدهم — ${PA}`, num(PL.absent)], [`مشاركون بعد غياب سابق — ${PA}`, num(PL.after)], [`شهادات صدرت — ${PA}`, num(PL.issued)], ["مجدولون للجلسات القادمة", num(PL.sched)], ["مدفوعات بانتظار تأكيدكم", num(PL.claimed)], ["لم يدفعوا بعد", num(PL.due)], [`مختبرون بمؤشرات تستدعي المراجعة — ${PA}`, num(PL.flag)]], "rtl") : "";
      const GR = (d.gr332 || null) as Record<string, any> | null;
      const grAr = GR && GR.courses ? hd("رصد الدرجات", "rtl") + card([["مقررات الفصل الجاري", num(GR.courses)], ["مقررات لم يكتمل رصدها", num(GR.missing)], ["منها بلا أستاذ مُسنَد", num(GR.unassigned)], ["درجات مرصودة لم تُنشر", num(GR.unpub)]], "rtl") : "";
      const grEn = GR && GR.courses ? hd("Grade entry", "ltr") + card([["Courses this semester", num(GR.courses)], ["Courses with grades missing", num(GR.missing)], ["Of which have no assigned teacher", num(GR.unassigned)], ["Recorded grades not yet published", num(GR.unpub)]], "ltr") : "";
      const VS = (d.vis339 || null) as Record<string, any> | null;
      const vk = (k: string) => num((VS && VS.kinds && VS.kinds[k]) || 0);
      const visAr = VS && VS.visitors ? hd("زوار الموقع (أمس)", "rtl") + card([["زوار مختلفون", num(VS.visitors)], ["مشاهدات الصفحات", num(VS.views)], ["طلاب", vk("student")], ["خريجون", vk("alumni")], ["أعضاء هيئة التدريس", vk("faculty")], ["موظفو المعهد", vk("staff")], ["زوار من الخارج", vk("visitor")]], "rtl") : "";
      const visEn = VS && VS.visitors ? hd("Site visitors (last day)", "ltr") + card([["Unique visitors", num(VS.visitors)], ["Page views", num(VS.views)], ["Students", vk("student")], ["Alumni", vk("alumni")], ["Faculty", vk("faculty")], ["Staff", vk("staff")], ["External visitors", vk("visitor")]], "ltr") : "";
      const plEn = PL ? hd("Placement test", "ltr") + card([[`New registrations — ${PE}`, num(PL.new)], [`Participants (took the test) — ${PE}`, num(PL.part)], [`Absent from their session — ${PE}`, num(PL.absent)], [`Took the test after an earlier absence — ${PE}`, num(PL.after)], [`Certificates issued — ${PE}`, num(PL.issued)], ["Scheduled for upcoming sessions", num(PL.sched)], ["Payments awaiting your confirmation", num(PL.claimed)], ["Not paid yet", num(PL.due)], [`Test-takers flagged for review — ${PE}`, num(PL.flag)]], "ltr") : "";
      const alA = [Number(d.supp || 0) ? `عناوين بريد موقوفة تلقائياً لارتداد البريد إليها مرتين: ${num(d.supp)} — صحّحوا عناوين أصحابها من سجل البريد.` : "", d.elig_remind ? "نُشرت درجات، وشروط الأهلية الإضافية للتدريب الميداني (المستويات، الساعات، المعدل، المستحقات…) ما زالت معطّلة؛ فعّلوها من إعدادات التدريب الميداني إن رغبتم." : ""].filter(Boolean);
      const alE = [Number(d.supp || 0) ? `Email addresses auto-suspended after two bounces: ${num(d.supp)} — correct them from the mail log.` : "", d.elig_remind ? "Grades have been published while the extra field-training eligibility conditions are still disabled; enable them in the field-training settings if desired." : ""].filter(Boolean);
      const alAr = alA.length ? hd("تنبيهات", "rtl") + alA.map((x) => P(x, "rtl")).join("") : "", alEn = alE.length ? hd("Alerts", "ltr") + alE.map((x) => P(x, "ltr")).join("") : "";
      const TA = per === "daily" ? "التقرير اليومي للإدارة" : per === "weekly" ? "التقرير الأسبوعي للإدارة" : "التقرير الشهري للإدارة", TE = per === "daily" ? "Daily Administration Report" : per === "weekly" ? "Weekly Administration Report" : "Monthly Administration Report";
      const SA = per === "daily" ? "التقرير اليومي" : per === "weekly" ? "التقرير الأسبوعي" : "التقرير الشهري", SE = per === "daily" ? "Daily Report" : per === "weekly" ? "Weekly Report" : "Monthly Report";
      const intA = per === "daily" ? `ملخص آخر 24 ساعة حتى صباح ${r.ref_id}:` : per === "weekly" ? `ملخص الأسبوع (${r.ref_id}):` : `ملخص شهر ${r.ref_id}:`;
      const intE = per === "daily" ? `Summary of the last 24 hours up to the morning of ${r.ref_id}:` : per === "weekly" ? `Summary of the week (${r.ref_id}):` : `Summary of the month ${r.ref_id}:`;
      t = { subject: `${SA} — ${r.ref_id} / ${SE} — At Tamhid`, titleAr: TA, titleEn: TE, dearAr: "الإدارة المركزية", dearEn: "Central Administration",
        ar: intA, extraAr: card([["طلبات تسجيل جديدة", n("apps_new")], ["الطلبات حسب البرنامج", pA], ["طلبات مفتوحة لم يُبتّ فيها", n("apps_open")], ["منها بقبول مبدئي ينتظر القرار النهائي", n("apps_pre")], ["طلاب جدد", n("students_new")], ["إجمالي الطلاب", n("students")], ["وثائق صادرة", n("certs_new")], ["طلبات وثائق قيد المراجعة", n("docreq_open")], ["تسليمات اختبارات جديدة", n("subs_new")], ["رسائل أُرسلت / تعذّر إرسالها / ارتدّت", `${n("mail_sent")} / ${n("mail_failed")} / ${n("mail_bounced")}`], ["آخر نسخة احتياطية (مكة)", lb], ["أخطاء الواجهة المسجّلة (آخر 24 ساعة)", n("fe_errs")]], "rtl") + plAr + grAr + visAr + finAr + idnAr + ftAr + alAr,
        en: intE, extraEn: card([["New applications", n("apps_new")], ["Applications by programme", pE], ["Open applications", n("apps_open")], ["Provisionally accepted, awaiting final decision", n("apps_pre")], ["New students", n("students_new")], ["Total students", n("students")], ["Documents issued", n("certs_new")], ["Document requests under review", n("docreq_open")], ["New exam submissions", n("subs_new")], ["Emails sent / failed / bounced", `${n("mail_sent")} / ${n("mail_failed")} / ${n("mail_bounced")}`], ["Last backup (Makkah time)", lb], ["Front-end errors logged (last 24 hours)", n("fe_errs")]], "ltr") + plEn + grEn + visEn + finEn + idnEn + ftEn + alEn,
        btn: { url: B.base + "#/fin", ar: "فتح السجل المالي", en: "Open the finance ledger" } };
    }
    let extra: Att[] = [];
    if (r.kind === "reg_pend" || r.kind === "risk" || r.kind === "alumni") {
      const { data: srow } = await admin.from("students").select("id,data").eq("id", String(r.ref_id)).maybeSingle();
      const sd = (srow?.data || {}) as Record<string, unknown>;
      if (!srow || sd.deleted) { await fin(r, "skipped", "no_student"); skipped++; continue; }
      const per = person(String(r.ref_id), sd);
      const deptTo = unitMails(String(r.data?.unit || ""));
      if (r.kind === "reg_pend") {
        const eq = r.data?.what === "eq";
        to = deptTo.length ? deptTo : central;
        const rowsA: Array<[string, string]> = [["الطالب", per.name + " — " + per.id], ["البرنامج", p.ar], ["القسم", u.ar || "—"], [eq ? "نوع الطلب" : "اختيارات بانتظار الاعتماد", eq ? "معادلة مقررات" : String(r.data?.n || "")]];
        const rowsE: Array<[string, string]> = [["Student", per.nameEn + " — " + per.id], ["Programme", p.en], ["Department", u.en || "—"], [eq ? "Request" : "Choices awaiting approval", eq ? "Course equivalency" : String(r.data?.n || "")]];
        t = { subject: (eq ? "طلب معادلة مقررات" : "تسجيل مقررات بانتظار اعتماد القسم") + ` — ${per.id} / ` + (eq ? "Equivalency Request" : "Course Registration Awaiting Approval"), titleAr: eq ? "طلب معادلة مقررات من طالب" : "تسجيل مقررات بانتظار الاعتماد", titleEn: eq ? "Course Equivalency Request" : "Course Registration Awaiting Approval", dearAr: "رئاسة القسم", dearEn: "Head of Department",
          ar: eq ? "قدّم الطالب التالي طلب معادلة مقررات من بوابته، وهو بانتظار مراجعة القسم:" : "سجّل الطالب التالي حزمة مستواه، واختار متطلبات عامة أو اختيارية تنتظر اعتماد القسم:", extraAr: card(rowsA, "rtl"),
          en: eq ? "The following student submitted a course equivalency request from the portal; it awaits the department's review:" : "The following student registered their level package and chose general or elective courses that await the department's approval:", extraEn: card(rowsE, "ltr"),
          btn: { url: adminUrl, ar: "المراجعة في بوابة الإدارة", en: "Review in the admin portal" } };
      } else if (r.kind === "risk") {
        const fin2 = r.data?.lvl === "final", g = String(r.data?.gpa ?? "");
        to = [...new Set([...(EMAIL.test(per.email) ? [per.email] : []), ...deptTo])];
        t = { subject: (fin2 ? "إنذار أكاديمي نهائي" : "إنذار أكاديمي") + " — " + p.ar + " / " + (fin2 ? "Final Academic Warning" : "Academic Warning"), titleAr: fin2 ? "إنذار أكاديمي نهائي" : "إنذار أكاديمي مبكر", titleEn: fin2 ? "Final Academic Warning" : "Early Academic Warning", dearAr: dearA(per, "student"), dearEn: dearE(per),
          ar: `انخفض معدلكم التراكمي في ${p.ar} إلى ${g} من 5.00، وهو ${fin2 ? "دون الحد الأدنى للإنذار النهائي" : "دون الحد المطلوب"}. نرجو مراجعة المرشد الأكاديمي في ${u.ar || "القسم"} لوضع خطة لرفع المعدل. أُرسلت نسخة من هذه الرسالة إلى القسم.`,
          en: `Your cumulative GPA in ${p.en} has dropped to ${g} out of 5.00, which is ${fin2 ? "below the final-warning threshold" : "below the required level"}. Please see your academic adviser in ${u.en || "the department"} to agree a plan to raise it. A copy of this message was sent to the department.`,
          extraAr: card([["المعدل التراكمي", g + " / 5.00"], ["حد الإنذار", String(r.data?.warn ?? "2.00")], ["حد الإنذار النهائي", String(r.data?.final ?? "1.50")]], "rtl"),
          btn: { url: B.base + "?p=" + encodeURIComponent(per.id), ar: "عرض سجلي الأكاديمي", en: "View my academic record" } };
      } else {
        if (!EMAIL.test(per.email)) { await fin(r, "skipped", "no_email"); skipped++; continue; }
        to = [per.email];
        t = { subject: String(r.data?.subj || "رسالة إلى خريجي المعهد"), titleAr: String(r.data?.subj || "رسالة إلى خريجي المعهد"), titleEn: "A Message to Our Graduates", dearAr: (per.f ? "الخريجة الكريمة " : "الخريج الكريم ") + per.name, dearEn: "Dear " + per.nameEn,
          ar: String(r.data?.body || ""), en: "This message from the Institute to its graduates is in Arabic above.",
          btn: { url: B.base + "?p=" + encodeURIComponent(per.id), ar: "الدخول إلى البوابة", en: "Sign in to the portal" } };
      }
    } else if (r.kind === "msg") {
      // v119: رسالة عامة لشخص (طالب/مدرّس/موظف): تذكيرات التقويم وتحديثات الجدول
      const kind = KIND(String(r.ref_id)), tbl = kind ? TBL[kind] : "";
      const { data: prow } = tbl ? await admin.from(tbl).select("id,data").eq("id", String(r.ref_id)).maybeSingle() : { data: null };
      const pd = (prow?.data || {}) as Record<string, unknown>;
      const per = person(String(r.ref_id), pd);
      if (!prow || pd.deleted || !EMAIL.test(per.email)) { await fin(r, "skipped", "no_email"); skipped++; continue; }
      to = [per.email];
      const d = (r.data || {}) as Record<string, string>;
      t = { subject: `${d.subj || "رسالة من المعهد"}${d.subjEn ? " / " + d.subjEn : ""}`, titleAr: d.subj || "رسالة من المعهد", titleEn: d.subjEn || "A Message from the Institute", dearAr: dearA(per, kind === "student" ? "student" : "staff"), dearEn: dearE(per),
        ar: d.body || "", en: d.bodyEn || "Details are in Arabic above.",
        btn: { url: B.base + "?p=" + encodeURIComponent(per.id), ar: "الدخول إلى البوابة", en: "Sign in to the portal" },
        from: d.fromAr ? [d.fromAr, d.fromEn || d.fromAr] : /^fin263/.test(String(r.k || "")) ? D_FIN : /^pub27/.test(String(r.k || "")) ? D_REG : undefined };
    } else if (r.kind === "backup") {
      to = central;
      const { data: bj, error: be } = await admin.rpc("v115_backup_json");
      if (be || !bj) { await fin(r, "fail", "backup: " + String(be?.message || "empty")); failed++; continue; }
      const raw = new TextEncoder().encode(JSON.stringify(bj));
      const gz = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
      let bin = ""; for (let i = 0; i < gz.length; i += 0x8000) bin += String.fromCharCode(...gz.subarray(i, i + 0x8000));
      extra = [{ filename: `attamhid-backup-${r.ref_id}.json.gz`, content: btoa(bin), content_type: "application/gzip" }];
      const tables = Object.keys(((bj as Record<string, unknown>).tables || {}) as Record<string, unknown>).length;
      const mb = (gz.length / 1048576).toFixed(2);
      t = { subject: `النسخة الاحتياطية الأسبوعية — ${r.ref_id} / Weekly Backup — At Tamhid`, titleAr: "النسخة الاحتياطية الأسبوعية", titleEn: "Weekly Backup", dearAr: "الإدارة المركزية", dearEn: "Central Administration",
        ar: "مرفق بهذه الرسالة نسخة احتياطية كاملة من بيانات الموقع، احفظوها في مكان آمن خارج الخادم. الملف مضغوط (gzip) ويحوي بيانات الطلاب الشخصية، فلا تشاركوه. لا يتضمن كلمات المرور ولا سجلات الدخول.", extraAr: card([["التاريخ", String(r.ref_id)], ["عدد الجداول", String(tables)], ["حجم الملف", mb + " MB"]], "rtl"),
        en: "Attached is a full backup of the website data. Keep it somewhere safe outside the server. The file is compressed (gzip) and contains students' personal data, so do not share it. It contains no passwords or sign-in records.", extraEn: card([["Date", String(r.ref_id)], ["Tables", String(tables)], ["File size", mb + " MB"]], "ltr"),
        btn: { url: adminUrl, ar: "فتح بوابة الإدارة", en: "Open the admin portal" } };
    }
    if (!t || !to.length) { await fin(r, "skipped", t ? "no_recipient" : "unknown"); skipped++; continue; }
    let ok = true, lastId = 0, err = "";
    for (const addr of to) { const s = await sendLogged("notify_" + r.kind, String(r.ref_id), addr, t, null, extra); if (s.ok) lastId = s.id || lastId; else { ok = false; err = s.error || "send_failed"; } }
    if (ok) { await fin(r, "sent", "", lastId); sent++; } else { await fin(r, "fail", err); failed++; }
  }
  return { sent, failed, skipped };
}

// ---------- «نسيت كلمة المرور» ----------
const b64u = (u: Uint8Array) => btoa(String.fromCharCode(...u)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function forgot(ident: string) {
  const ok = { ok: true }; // لا نكشف هل الرقم موجود
  const ref = ident.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\s+/g, "");
  if (!/^\d{8,9}$/.test(ref) || !ON) return ok;
  const hour = new Date(Date.now() - 3600e3).toISOString();
  const { count: perRef } = await admin.from("v108_pw_reset").select("hash", { count: "exact", head: true }).eq("ref_id", ref).gt("at", hour);
  const { count: all } = await admin.from("v108_pw_reset").select("hash", { count: "exact", head: true }).gt("at", new Date(Date.now() - 600e3).toISOString());
  if ((perRef || 0) >= 3 || (all || 0) >= 40) return ok;
  const { data: a } = await admin.from("v83_acc").select("user_id,role").eq("ref_id", ref).maybeSingle();
  if (!a) return ok;
  const t = TBL[a.role]; if (!t) return ok;
  const { data: h } = await admin.from(t).select("id,data").eq("id", ref).maybeSingle();
  const d = (h?.data || {}) as Record<string, unknown>;
  if (!h || d.deleted || String(d.active) === "false" || String(d.active) === "0") return ok;
  const p = person(ref, d);
  if (!EMAIL.test(p.email)) return ok;
  const tok = b64u(crypto.getRandomValues(new Uint8Array(32)));
  await admin.from("v108_pw_reset").insert({ hash: await sha(tok), ref_id: ref, user_id: a.user_id, exp: new Date(Date.now() + 30 * 60e3).toISOString() });
  const B = await brand();
  const url = B.base + "#/reset/" + tok;
  await sendLogged("forgot", ref, p.email, {
    subject: "إعادة تعيين كلمة المرور — معهد التمهيد / Reset Your Password — At Tamhid",
    titleAr: "إعادة تعيين كلمة المرور", titleEn: "Reset Your Password", dearAr: dearA(p, a.role === "student" ? "student" : "staff"), dearEn: dearE(p),
    ar: `طُلبت إعادة تعيين كلمة المرور لحسابكم ذي الرقم ${ref}. اضغطوا الزر أدناه لاختيار كلمة مرور جديدة. الرابط صالح 30 دقيقة ولمرة واحدة فقط.`,
    en: `A password reset was requested for your account number ${ref}. Press the button to choose a new password. The link is valid for 30 minutes and can be used once.`,
    btn: { url, ar: "تعيين كلمة مرور جديدة", en: "Set a new password" },
    noteAr: "إن لم تطلبوا ذلك فتجاهلوا هذه الرسالة، ولن تتغير كلمة المرور.", noteEn: "If you did not request this, ignore this message; your password will not change.",
  });
  await alog("forgot", ref, ref, p.email.replace(/^(.{2}).*(@.*)$/, "$1***$2"));
  return ok;
}
async function tokRow(token: string) {
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return null;
  const { data } = await admin.from("v108_pw_reset").select("*").eq("hash", await sha(token)).maybeSingle();
  if (!data || data.used_at || Date.parse(data.exp) < Date.now()) return null;
  return data as { hash: string; ref_id: string; user_id: string; exp: string };
}
async function resetCheck(token: string) {
  const r = await tokRow(token);
  return r ? { ok: true, ref_id: r.ref_id, exp: r.exp } : { error: "invalid" };
}
async function resetPw(token: string, password: string) {
  const r = await tokRow(token);
  if (!r) return { error: "invalid" };
  if (!strong(password)) return { error: "weak" };
  const c = await accChange(r.user_id, password) as { ok?: boolean; error?: string };
  if (!c.ok) return c;
  await admin.from("v108_pw_reset").update({ used_at: new Date().toISOString() }).eq("ref_id", r.ref_id).is("used_at", null);
  await admin.from("v83_acc").update({ fails: 0, locked_until: null }).eq("user_id", r.user_id);
  await alog("pw_reset_self", r.ref_id, r.ref_id);
  try {
    const { data: a } = await admin.from("v83_acc").select("role").eq("user_id", r.user_id).maybeSingle();
    const t = a ? TBL[a.role] : ""; const { data: h } = t ? await admin.from(t).select("data").eq("id", r.ref_id).maybeSingle() : { data: null };
    const p = person(r.ref_id, (h?.data || {}) as Record<string, unknown>);
    if (EMAIL.test(p.email)) {
      const B = await brand();
      await sendLogged("pw_changed", r.ref_id, p.email, {
        subject: "تم تغيير كلمة المرور — معهد التمهيد / Password Changed — At Tamhid", titleAr: "تم تغيير كلمة المرور", titleEn: "Your Password Was Changed",
        dearAr: dearA(p, a?.role === "student" ? "student" : "staff"), dearEn: dearE(p),
        ar: `تغيّرت كلمة المرور لحسابكم ذي الرقم ${r.ref_id} الآن. إن لم تكونوا أنتم من غيّرها فتواصلوا فوراً مع قسم القبول والتسجيل.`,
        en: `The password for your account number ${r.ref_id} has just been changed. If this was not you, contact the Admission and Registration Department immediately.`,
        btn: { url: B.base + "?p=" + encodeURIComponent(r.ref_id), ar: "الدخول إلى البوابة", en: "Sign in to the portal" } });
    }
  } catch { /* */ }
  return { ok: true, ref_id: r.ref_id };
}
