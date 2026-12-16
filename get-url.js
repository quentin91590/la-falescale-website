import https from 'node:https';
https.get('https://maps.app.goo.gl/4m8zVAzLQtkA79SEA', (res) => {
  console.log("Location:", res.headers.location);
});
