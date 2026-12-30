// Maakt de deelafbeeldingen (1200 x 630) uit de gebouwde site. Draai eerst npm run build, daarna dit, en bouw opnieuw.
import { launch } from './browser.mjs';
import { serve } from './serve.mjs';
const site = await serve({ port: 0 });
const browser = await launch();
for (const [lang, path] of [['nl', '/'], ['en', '/en/']]) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(site.url + path);
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: `.site-head nav,.site-head .btn,.menu,.hero-text>div,.app-bar,.inspector,figcaption{display:none!important}.site-head{border:0!important}.hero{padding-top:8px!important}.hero-text{display:block!important;margin-bottom:34px!important}h1{font-size:62px!important;max-width:18ch}.logo img{width:230px!important;height:56px!important}.app{border-radius:14px!important}.flow{--lane-h:6.6rem!important}` });
  await page.screenshot({ path: `public/og-${lang}.png` });
}
await browser.close(); site.close();
