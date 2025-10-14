const express = require('express');
const puppeteer = require('puppeteer');

const app = express();
app.get('/', (req, res) => res.send('✅ Bot is running'));

app.listen(process.env.PORT || 3000);

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://freebitcoinclick.com/', { waitUntil: 'networkidle2' });

  await page.click('.Header_login__aS1tU');
  await page.waitForSelector('.CreateAccount_link__gNu5i');
  await page.click('.CreateAccount_link__gNu5i');

  await page.waitForSelector('input[name="email"]');
  await page.type('input[name="email"]', 'usermainer@yopmail.com');
  await page.type('input[name="password"]', 'Marshal963');

  await page.click('.SignIn_button__bXTeV');
  await page.waitForNavigation({ waitUntil: 'networkidle2' });

  while (true) {
    try {
      await page.waitForSelector('.Main_button__Mal_0', { timeout: 60000 });
      await page.click('.Main_button__Mal_0');

      await page.waitForSelector('.Modal_close__GqG9f', { timeout: 60000 });
      await page.click('.Modal_close__GqG9f');

      console.log('✅ Claim انجام شد. انتظار 10 دقیقه...');
      await new Promise(resolve => setTimeout(resolve, 10 * 60 * 1000));

      await page.reload({ waitUntil: 'networkidle2' });
      console.log('🔄 صفحه رفرش شد. آماده برای Claim بعدی.');
    } catch (err) {
      console.error('⚠️ خطا در چرخه:', err.message);
      await new Promise(resolve => setTimeout(resolve, 60 * 1000));
    }
  }
})();
