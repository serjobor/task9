const express = require('express');
const puppeteer = require('puppeteer');

const app = express();

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  next();
});

app.use(express.urlencoded({ extended: true }));

app.get('/login/', (_, res) => {
  res.send('b8d44289-d86a-471b-9f1d-aceec5c9e948');
});

app.get('/test/', async (req, res) => {
  const targetURL = req.query.URL;

  console.log(`Получен URL: ${targetURL}`)

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    })

    const page = await browser.newPage();

    await page.goto(targetURL, { waitUntil: 'domcontentloaded' });

    await page.click('#bt');


    await page.waitForFunction(() => {
      const input = document.querySelector('#inp');
      return input.value;
    }, { timeout: 2000 });

    const result = await page.evaluate(() => {
      return document.querySelector('#inp').value;
    });

    console.log(`Результат: ${result}`)

    res.send(result);
  } catch (error) {
    console.error("Ошибка:", error);
    res.status(500).send("Ошибка сервера при обработке puppeteer");
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
