import fs from 'fs';
import path from 'path';

const AUTH_URL = 'http://4.224.186.213/evaluation-service/auth';
const NOTIFICATIONS_URL = 'http://4.224.186.213/evaluation-service/notifications';

function getCredentials() {
  const filePath = path.join(process.cwd(), 'response.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

async function fetchToken(credentials) {
  const response = await fetch(AUTH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });

  if (!response.ok) {
    const payload = await response.text();
    throw new Error(`Auth failed (${response.status}): ${payload}`);
  }

  const data = await response.json();
  return data.access_token || data.token;
}

export default async function handler(req, res) {
  try {
    const credentials = getCredentials();
    const token = await fetchToken(credentials);

    const query = new URLSearchParams();
    if (req.query.limit) query.set('limit', String(req.query.limit));
    if (req.query.page) query.set('page', String(req.query.page));
    if (req.query.notification_type) query.set('notification_type', String(req.query.notification_type));

    const response = await fetch(`${NOTIFICATIONS_URL}?${query.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const payload = await response.text();
      return res.status(response.status).send(payload);
    }

    const payload = await response.json();
    return res.status(200).json(payload);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
