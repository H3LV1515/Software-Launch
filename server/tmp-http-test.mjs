import fs from 'node:fs';

const url = 'http://localhost:3000/api/v1/auth/login';
const body = { email: 'admin@softwarelaunch.com', password: 'admin123' };

try {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  const output = {
    status: res.status,
    ok: res.ok,
    body: text,
  };
  fs.writeFileSync('tmp-http-response.json', JSON.stringify(output, null, 2));
} catch (err) {
  fs.writeFileSync('tmp-http-response.json', JSON.stringify({ error: err.message, stack: err.stack }, null, 2));
  process.exit(1);
}
