const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + path.join(__dirname, 'samples.html'));
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(__dirname, 'og-samples.png') });
  await b.close();
})();
