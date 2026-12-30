// Tells Bing, and other search engines that use IndexNow, that the pages in sitemap.xml changed.
// Run it after the site has been published:  npm run indexnow
import { readFileSync, readdirSync } from 'node:fs';

const site = new URL('../site/', import.meta.url);
const keyFile = readdirSync(site).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error('No IndexNow key file in site/.');
const key = keyFile.slice(0, -4);
const sitemap = readFileSync(new URL('sitemap.xml', site), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const host = new URL(urlList[0]).host;
const keyLocation = `https://${host}/${keyFile}`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) {
  throw new Error(`The key file is not live at ${keyLocation} yet. Publish the site first.`);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
console.log(response.status, response.statusText, urlList);
if (!response.ok) process.exit(1);
