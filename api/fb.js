export default async function handler(req, res) {
  // CORS headers (App / APK / Browser ကနေ ခေါ်လို့ရအောင်)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // သင့်ရဲ့ Firebase Realtime Database URL
  const FIREBASE_DB_URL = 'https://td-delivery-70c79-default-rtdb.asia-southeast1.firebasedatabase.app';

  try {
    // ?path=orders သို့မဟုတ် ?path=shops စသဖြင့် ပို့လာတာကို ယူမယ်
    const rawPath = req.query.path || '';
    const cleanPath = rawPath.replace(/^\/+|\/+$/g, '');
    const targetUrl = `${FIREBASE_DB_URL}/${cleanPath}.json`;

    const fetchOptions = {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (['POST', 'PUT', 'PATCH'].includes(req.method) && req.body !== undefined) {
      fetchOptions.body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    }

    const fbResponse = await fetch(targetUrl, fetchOptions);
    const data = await fbResponse.json();

    return res.status(fbResponse.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Proxy error' });
  }
}
