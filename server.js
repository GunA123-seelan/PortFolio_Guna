/**
 * Serves the production Angular build (SPA fallback to index.html).
 * Run: npm run build && npm run serve:prod
 */
const express = require('express');
const path = require('path');

const app = express();
const distBrowser = path.join(__dirname, 'dist', 'portfolio-app', 'browser');

app.use(express.static(distBrowser, { maxAge: '7d', index: false }));

app.get('*', (req, res) => {
  res.sendFile(path.join(distBrowser, 'index.html'));
});

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => {
  console.log(`Portfolio live at http://localhost:${port}`);
});
