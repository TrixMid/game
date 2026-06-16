const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 720 });

  const templatesDir = path.join(__dirname, 'src/main/resources/templates');
  const filesToVerify = [
    'index.html',
    'questions.html',
    'teams.html',
    'levels2.html'
  ];

  for (const file of filesToVerify) {
    const filePath = path.join(templatesDir, file);
    if (fs.existsSync(filePath)) {
      // For Phaser templates like levels2.html, we might just see a blank screen if CDN fails
      // but we can still check the UI overlay.
      await page.goto('file://' + filePath);
      await page.waitForTimeout(1000); // Wait a bit for Phaser to init (even if it fails)
      await page.screenshot({ path: path.join(__dirname, 'verification', file.replace('.html', '.png')) });
      console.log('Captured screenshot for ' + file);
    }
  }

  await browser.close();
})();
