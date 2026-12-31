// Called once a day by Vercel Cron (see vercel.json), because Supabase
// pauses free projects that get too little database activity.
const QUERIES = 5;

export default async function handler(req, res) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return res.status(500).json({ ok: false });
  }

  try {
    for (let i = 0; i < QUERIES; i++) {
      const r = await fetch(url + '/rest/v1/rooms?select=code&limit=1', {
        headers: { apikey: key, Authorization: 'Bearer ' + key }
      });
      if (!r.ok) throw new Error('Supabase HTTP ' + r.status);
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('keepalive error', error);
    return res.status(500).json({ ok: false });
  }
}
