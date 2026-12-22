export default async function handler(req, res) {
  const token = "9260077145:AAEH_vqawdHU3HqnPChrvdkC7X7mynQQstI";
  const chatId = "6831787395";

  // Direct browser test: /api/telegram?test=1
  if (req.method === 'GET' && req.query.test === '1') {
    const testMsg = "Test Alert: Vercel API bilkul sahi kaam kar rahi hai!";
    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(testMsg)}`;
    const response = await fetch(url);
    const data = await response.json();
    return res.status(200).json(data);
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) {}
  }
  const msg = body?.msg;
  if (!msg) return res.status(400).json({ error: 'No message provided' });

  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(msg)}`;
    const response = await fetch(url);
    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
