const url = 'http://localhost:3000/api/v1/auth/login';
const body = { email: 'admin@softwarelaunch.com', password: 'admin123' };

const res = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

console.log('status', res.status);
console.log('headers', Object.fromEntries(res.headers.entries()));
console.log('body', await res.text());
