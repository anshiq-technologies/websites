// Website enquiry handler (Vercel Function). Saves the enquiry, then emails it to support@anshiq.co.uk.
// Settings (Vercel > Project > Settings > Environment Variables), entered by the owner, never in code:
//   SUPABASE_SERVICE_KEY   lets this function save enquiries (table web_enquiries)
//   SMTP_PASS              the Zoho app password for support@anshiq.co.uk, to send the notification
//   SMTP_HOST (optional, default smtppro.zoho.uk), NOTIFY_TO (optional, default support@anshiq.co.uk)
import nodemailer from 'nodemailer'

// not secret: where enquiries are saved and which mailbox sends the notification
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://xznpftmmzpwbabqmcsus.supabase.co'
const SMTP_USER = process.env.SMTP_USER || 'support@anshiq.co.uk'

const LIMITS = { name: 120, email: 200, company: 160, country: 60, businessType: 80, message: 5000, budget: 60, timeframe: 60, contactBy: 40, phone: 40, shop: 160, tills: 40, plan: 40 }
const clean = (v, max, multiline = false) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, (c) => (multiline && c === '\n' ? '\n' : ' ')).trim().slice(0, max) : '')
// our own sites (and Vercel previews); a POST from any other website is refused
const ownOrigin = (o) => { try { const h = new URL(o).hostname; return /(^|\.)(anshiq\.co\.uk|anshiq\.com|frytill\.com|frytill\.co\.uk)$/.test(h) || h.endsWith('.vercel.app') || h === 'localhost' } catch { return false } }
const recent = new Map() // simple per-instance rate limit: 5 enquiries per address per 10 minutes

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })
  if (req.headers.origin && !ownOrigin(req.headers.origin)) return res.status(403).json({ error: 'Not allowed' })
  const b = typeof req.body === 'object' && req.body ? req.body : {}
  // bots fill the hidden field: pretend it worked
  if (b.website) return res.status(200).json({ ok: true })

  const e = {}
  for (const [k, max] of Object.entries(LIMITS)) e[k] = clean(b[k], max, k === 'message')
  const services = Array.isArray(b.services) ? b.services.slice(0, 12).map((s) => clean(s, 80)).filter(Boolean) : []
  const site = b.site === 'frytill' ? 'frytill' : 'anshiq'
  const kind = ['project', 'contact', 'trial'].includes(b.kind) ? b.kind : 'contact'
  if (!e.name || !e.message && kind !== 'trial' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) return res.status(400).json({ error: 'Missing name, email or message' })

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown'
  const now = Date.now()
  const hits = (recent.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000)
  if (hits.length >= 5) return res.status(429).json({ error: 'Too many enquiries, please email us' })
  recent.set(ip, [...hits, now])

  const row = { site, kind, ...e, services }
  const KEY = process.env.SUPABASE_SERVICE_KEY || ''
  let saved = false
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/web_enquiries`, {
      method: 'POST',
      // new-style secret keys (sb_secret_...) go in apikey only; legacy service_role keys are JWTs and also go in Authorization
      headers: { apikey: KEY, ...(KEY.startsWith('eyJ') ? { Authorization: `Bearer ${KEY}` } : {}), 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    })
    saved = r.ok
  } catch {}

  let mailed = false
  try {
    const t = nodemailer.createTransport({ host: process.env.SMTP_HOST || 'smtppro.zoho.uk', port: 465, secure: true, auth: { user: SMTP_USER, pass: process.env.SMTP_PASS } })
    const lines = [['Site', site], ['Type', kind], ['Name', e.name], ['Email', e.email], ['Phone', e.phone], ['Company', e.company], ['Shop', e.shop], ['Tills', e.tills], ['Plan', e.plan], ['Country', e.country], ['Business type', e.businessType], ['Services', services.join(', ')], ['Budget', e.budget], ['Timeframe', e.timeframe], ['Contact by', e.contactBy]]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
    await t.sendMail({
      from: `"${site === 'frytill' ? 'FryTill website' : 'Anshiq website'}" <${SMTP_USER}>`,
      to: process.env.NOTIFY_TO || 'support@anshiq.co.uk',
      replyTo: e.email,
      subject: `New ${kind} enquiry from ${e.name}${e.company || e.shop ? ` (${e.company || e.shop})` : ''}`,
      text: `${lines.join('\n')}\n\n${e.message}\n\nSaved to database: ${saved ? 'yes' : 'NO (check settings)'}`,
    })
    mailed = true
  } catch {}

  if (!saved && !mailed) return res.status(502).json({ error: 'Could not send' })
  return res.status(200).json({ ok: true })
}
