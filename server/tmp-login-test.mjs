const res = await fetch('http://localhost:3000/api/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'admin@softwarelaunch.com', password: 'admin123' }),
});
console.log('status', res.status);
console.log(await res.text());
