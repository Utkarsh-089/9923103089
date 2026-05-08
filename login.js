const http = require('http');
const fs = require('fs');

const payload = JSON.stringify({
    "email": "9923103089@mail.jiit.ac.in",
    "name": "utkarsh chauhan",
    "rollNo": "9923103089",
    "accessCode": "MdprhE",
    "clientID": "b7f1b201-db86-4025-a33e-7e92b3242a8e",
    "clientSecret": "uVMCUZbhBCExsxYS"
});

const options = {
  hostname: '4.224.186.213',
  port: 80,
  path: '/evaluation-service/auth',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  },
  timeout: 10000
};

function makeRequest() {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      console.log('Status:', res.statusCode);
      console.log('Headers:', JSON.stringify(res.headers));
      res.setEncoding('utf8');
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        console.log('Response body:', body || '<empty>');
        try {
          const data = JSON.parse(body);
          const output = {
            request: JSON.parse(payload),
            response: data
          };
          fs.writeFileSync('response.json', JSON.stringify(output, null, 2));
          console.log('Response saved to response.json');
          resolve();
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('timeout', () => {
      console.error('Request timed out');
      req.destroy();
      reject(new Error('Request timed out'));
    });

    req.on('error', (err) => {
      console.error('Request error:', err.message);
      reject(err);
    });

    req.write(payload);
    req.end();
  });
}

makeRequest()
  .then(() => {
    console.log('Request completed successfully');
  })
  .catch((err) => {
    console.error('Request failed:', err.message);
  })
  .finally(() => {
    process.exit(0);
  });

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});