const http = require('http');

const data = JSON.stringify({ username: 'smoke_admin', password: 'pass' });

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/auth/admin/signup',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    try {
      console.log('BODY', JSON.parse(body));
    } catch (e) {
      console.log('BODY', body);
    }
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.error('REQUEST ERROR', e.message);
  process.exit(2);
});

req.write(data);
req.end();
