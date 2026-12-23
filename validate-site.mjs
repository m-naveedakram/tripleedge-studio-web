import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const git = (...args) => execFileSync('git', args, {cwd:root, encoding:'utf8', maxBuffer:64 * 1024 * 1024});
const baseline = name => git('show', `HEAD:${name}`);
const normalize = value => value.replace(/\r\n/g, '\n');
const stripRaw = html => html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
const style = html => html.match(/<style>([\s\S]*?)<\/style>/)?.[1].replace(/\r\n/g, '\n');
const existing = git('ls-tree', '-r', '--name-only', 'HEAD').trim().split('\n');
const allowedChanges = new Set(['index.html','legal.html','terms.html','sitemap.xml','README.md','validate-site.mjs','data/play-metadata.json','scripts/sync-play-metadata.mjs']);
const changed = git('diff', '--name-only', 'HEAD').trim().split('\n').filter(Boolean);
assert(changed.every(name => allowedChanges.has(name) || name.startsWith('battery_monitor/') || name.startsWith('khmer_keyboard/') || name.startsWith('pocket_soundboard/') || name.startsWith('tilepaw/') || name.startsWith('bhojpuri_birthday/') || name.startsWith('assamese_birthday/') || name.startsWith('maithili_birthday/') || name.startsWith('vintage_christmas/') || name.startsWith('usb_screen_mirroring/') || name.startsWith('khmer_lunar_calendar/') || name.startsWith('construction_calculator/')), `Unexpected tracked modifications: ${changed}`);
const preserved = existing.filter(name => !allowedChanges.has(name) && !name.startsWith('khmer_keyboard/') && !name.startsWith('pocket_soundboard/') && !name.startsWith('tilepaw/') && !name.startsWith('khmer_lunar_calendar/') || name.startsWith('bhojpuri_birthday/') || name.startsWith('assamese_birthday/') || name.startsWith('maithili_birthday/') || name.startsWith('vintage_christmas/') || name.startsWith('usb_screen_mirroring/'));
for (const name of preserved) {
  const actual = fs.readFileSync(path.join(root, name));
  const original = execFileSync('git', ['show', `HEAD:${name}`], {cwd:root, maxBuffer:64 * 1024 * 1024});
  assert(name.endsWith('.png') ? actual.equals(original) : normalize(actual.toString('utf8')) === normalize(original.toString('utf8')), `Existing file changed: ${name}`);
}
for (const name of ['index.html','legal.html']) {
  assert.equal(style(read(name)), style(baseline(name)), `${name} styles changed`);
  // Compare surrounding markup, allowing this app's entry both before and after an approved commit.
  if (name === 'index.html') {
    const cards = [['battery_monitor','src="battery_monitor/icon.png"'],['khmer_lunar_calendar','src="khmer_lunar_calendar/icon.png"'],['khmer_keyboard','src="khmer_keyboard/icon.png"'],['pocket_soundboard','src="pocket_soundboard/icon.png"'],['ocr_text_scanner','src="ocr_text_scanner/icon.png"'],['tilepaw','href="tilepaw/privacy.html"'],['kawaii_zipper','com.tripleedgestudio.kawaiizipper'],['kannada_birthday','com.tripleedgestudio.kannadabirthdayframe'],['bhojpuri_birthday','src="bhojpuri_birthday/icon.png"'],['assamese_birthday','src="assamese_birthday/icon.png"'],['maithili_birthday','src="maithili_birthday/icon.png"'],['vintage_christmas','src="vintage_christmas/icon.png"'],['usb_screen_mirroring','src="usb_screen_mirroring/icon.png"'],['qibla_finder_compass','src="qibla_finder_compass/icon.png"'],['telugu_birthday','src="telugu_birthday/icon.png"'],['drive_companion','src="drive_companion/icon.png"'],['tv_remote','src="tv_remote/icon.png"'],['fiveg_lte','href="fiveg_lte/privacy.html"'],['construction_calculator','src="construction_calculator/icon.png"']];
    const removeCard = input => cards.reduce((html, [, needle]) => {
      const pos = html.indexOf(needle);
      if (pos < 0) return html;
      const start = html.lastIndexOf('\n\n          <article', pos);
      const end = html.indexOf('</article>', pos) + '</article>'.length;
      assert(start >= 0 && end > pos);
      return html.slice(0,start)+html.slice(end);
    }, normalize(input)).replace(/<strong class="review">\d+<\/strong>/,'<strong class="review">N</strong>').replace(/<strong class="live">\d+<\/strong>/, '<strong class="live">N</strong>');
    const removeTermsLink = html => html.replace(/\s*<a href="terms\.html">Terms of Service<\/a>/, '');
    assert.equal(removeTermsLink(removeCard(read(name))).trimEnd().replace(/\n{3,}/g,'\n\n'), removeTermsLink(removeCard(baseline(name))).trimEnd().replace(/\n{3,}/g,'\n\n'), 'Existing homepage markup changed');
  } else {
    const removeBlock = html => normalize(html)
      .replace(/      <div class="app-block">\n        <h2>Construction Calculators<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Battery Temp &amp; Heat Alerts<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Khmer Lunar Calendar<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>OCR Text Scanner<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Pocket Soundboard<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>USB Screen Mirroring<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Vintage Christmas Postcard Maker<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Tv Remote<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Maithili Birthday Photo Frames<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Assamese Birthday Photo Frames<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Bhojpuri Birthday Photo Frames<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/      <div class="app-block">\n        <h2>Tilepaw<\/h2>[\s\S]*?        <\/div>\n      <\/div>\n/, '')
      .replace(/        <\/div>\n      <\/div>\n      <p class="support-note">/, '        </div>\n      <p class="support-note">')
      .replace(/      <div class="app-block">\n        <h2>TripleEdge Studio<\/h2>\n        <div class="links"><a href="terms\.html">Terms of Service<\/a><\/div>\n      <\/div>\n/, '');
    assert.equal(removeBlock(read(name)).trimEnd().replace(/\n{3,}/g,'\n\n'), removeBlock(baseline(name)).trimEnd().replace(/\n{3,}/g,'\n\n'), 'Existing legal hub markup changed');
  }
}

const terms = read('terms.html');
assert(terms.includes('<title>Terms of Service — TripleEdge Studio</title>'));
assert(terms.includes('MILELE TECH (PRIVATE) LIMITED'));
assert(terms.includes('Effective Date:</strong> November 23, 2026'));
assert(terms.includes('mailto:zshn09171248@gmail.com'));
assert(terms.includes('rel="canonical" href="https://tripleedge-studio.vercel.app/terms.html"'));

const pages = ['privacy','terms','support'];
const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
for (const [app, packageName] of [['battery_monitor','com.tripleedgestudio.batterytempheatalerts'],['khmer_keyboard','com.tripleedgestudio.khmerkeyboard'],['pocket_soundboard','com.tripleedgestudio.soundboard'],['ocr_text_scanner','com.tripleedgestudio.ocrtextscanner'],['tilepaw','com.tripleedgestudio.tilepawgame'],['khmer_lunar_calendar','com.tripleedgestudio.khmerlunarcalendar'],['construction_calculator','com.tripleedgestudio.constructioncalculator']]) for (const page of pages) {
  const name = `${app}/${page}.html`;
  const html = read(name);
  assert(html.toLowerCase().startsWith('<!doctype html>'));
  assert(html.includes(packageName));
  assert(html.includes('mailto:zshn09171248@gmail.com'));
  assert(html.includes(`rel="canonical" href="https://tripleedge-studio.vercel.app/${name}"`));
  assert(html.includes('name="viewport"'));
  assert(!html.includes('\uFFFD'), 'Invalid UTF-8 replacement character');
  if (app !== 'tilepaw') assert.equal(style(html), style(read('baby_kick_counter/privacy.html')), 'Legal template styles differ');
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const sibling of pages) if (sibling !== page) assert(html.includes(`href="${sibling}.html"`));
  const stack = [];
  for (const tag of stripRaw(html).matchAll(/<\/?([a-zA-Z][\w:-]*)\b[^>]*>/g)) {
    const name = tag[1].toLowerCase();
    if (tag[0].startsWith('</')) assert.equal(stack.pop(), name, `Unbalanced tag in ${page}: ${tag[0]}`);
    else if (!voidTags.has(name) && !tag[0].endsWith('/>')) stack.push(name);
  }
  assert.equal(stack.length, 0, `Unclosed tags in ${page}`);
}

// Battery pages retain publisher templates without inferring Play availability.
const batteryLanding = read('battery_monitor/index.html');
assert.equal(style(batteryLanding), style(read('index.html')), 'Landing publisher styles differ');
const expectedNav = read('index.html').match(/<nav class="nav"[\s\S]*?<\/nav>/)[0]
  .replace('href="index.html"', 'href="../index.html"').replace('href="#apps"', 'href="../index.html#apps"').replace('href="legal.html"', 'href="../legal.html"');
const expectedFooter = read('index.html').match(/<footer class="footer">[\s\S]*?<\/footer>/)[0]
  .replace('href="legal.html"', 'href="../legal.html"').replace('href="terms.html"', 'href="../terms.html"');
assert(normalize(batteryLanding).includes(normalize(expectedNav)), 'Shared publisher navigation differs');
assert(normalize(batteryLanding).includes(normalize(expectedFooter)), 'Shared publisher footer differs');
const batteryCard = [...read('index.html').matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]).filter(card => card.includes('src="battery_monitor/icon.png"'));
assert.equal(batteryCard.length, 1);
assert(!/data-play-package|chip-live|chip-review|play\.google\.com/.test(batteryCard[0]), 'Unverified Play availability');
assert(batteryLanding.includes('Preparing release') && batteryLanding.includes('Battery Monitor'));
assert(!batteryLanding.includes('details?id=com.tripleedgestudio.batterytempheatalerts'));
assert(batteryLanding.includes('rel="canonical" href="https://tripleedge-studio.vercel.app/battery_monitor/index.html"'));
assert.equal((batteryLanding.match(/<h1\b/g) || []).length, 1);
const batteryStack = [];
for (const tag of stripRaw(batteryLanding).matchAll(/<\/?([a-zA-Z][\w:-]*)\b[^>]*>/g)) {
  const name = tag[1].toLowerCase();
  if (tag[0].startsWith('</')) assert.equal(batteryStack.pop(), name, 'Unbalanced landing markup');
  else if (!voidTags.has(name) && !tag[0].endsWith('/>')) batteryStack.push(name);
}
assert.equal(batteryStack.length, 0);
const batteryIcon = fs.readFileSync(path.join(root, 'battery_monitor/icon.png'));
assert.equal(batteryIcon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
assert.equal(batteryIcon.readUInt32BE(16), 1254);
assert.equal(batteryIcon.readUInt32BE(20), 1254);
for (const page of ['index',...pages]) assert(read('legal.html').includes('href="battery_monitor/' + page + '.html"'));

// Khmer Lunar Calendar uses the supplied launcher artwork and makes no unverified store-status claim.
const lunarCards = [...read('index.html').matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]).filter(card => card.includes('src="khmer_lunar_calendar/icon.png"'));
assert.equal(lunarCards.length, 1, 'Expected one Khmer Lunar Calendar card');
assert(!/play\.google\.com|chip-live|chip-review|data-play-package/.test(lunarCards[0]), 'Calendar availability must not be inferred');
for (const page of pages) {
  assert(lunarCards[0].includes(`href="khmer_lunar_calendar/${page}.html"`));
  assert.equal(read('legal.html').split(`href="khmer_lunar_calendar/${page}.html"`).length - 1, 1);
}
const lunarIcon = fs.readFileSync(path.join(root, 'khmer_lunar_calendar/icon.png'));
assert.equal(lunarIcon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
assert.equal(lunarIcon.readUInt32BE(16), 256);
assert.equal(lunarIcon.readUInt32BE(20), 256);

// Construction Calculators: publisher templates, supplied icon and no unverified store status.
const constructionLanding = read('construction_calculator/index.html');
assert.equal(style(constructionLanding), style(read('index.html')), 'Landing publisher styles differ');
assert(normalize(constructionLanding).includes(normalize(expectedNav)), 'Shared publisher navigation differs');
assert(normalize(constructionLanding).includes(normalize(expectedFooter)), 'Shared publisher footer differs');
assert(constructionLanding.includes('Preparing release'));
assert(!constructionLanding.includes('details?id=com.tripleedgestudio.constructioncalculator'));
const constructionCards = [...read('index.html').matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]).filter(card => card.includes('src="construction_calculator/icon.png"'));
assert.equal(constructionCards.length, 1);
assert(!/data-play-package|chip-live|chip-review|play\.google\.com/.test(constructionCards[0]), 'Unverified Play availability');
for (const page of ['index',...pages]) assert(read('legal.html').includes('href="construction_calculator/' + page + '.html"'));
assert.equal(fs.readFileSync(path.join(root, 'construction_calculator/icon.png')).subarray(0, 8).toString('hex'), '89504e470d0a1a0a');

function htmlFiles(directory) {
  return fs.readdirSync(directory, {withFileTypes:true}).flatMap(entry => {
    if (entry.name === '.git') return [];
    const full = path.join(directory,entry.name);
    return entry.isDirectory() ? htmlFiles(full) : entry.name.endsWith('.html') ? [full] : [];
  });
}
function brokenLinks(name, html) {
  const missing = [];
  for (const tag of stripRaw(html).matchAll(/<(?:a|link|img|script)\b[^>]*>/gi)) {
    for (const attr of tag[0].matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
      const href = attr[1];
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) continue;
      const relative = decodeURIComponent(href.split(/[?#]/)[0]);
      const target = relative.startsWith('/') ? path.join(root,relative) : path.resolve(root,path.dirname(name),relative);
      if (!fs.existsSync(target)) missing.push(`${name}: ${href}`);
    }
  }
  return missing;
}
const baselineBroken = new Set(existing.filter(name => name.endsWith('.html')).flatMap(name => brokenLinks(name, baseline(name))));
const files = htmlFiles(root);
let newBroken = [];
let existingBroken = [];
for (const full of files) {
  const name = path.relative(root,full).replaceAll('\\','/');
  for (const link of brokenLinks(name,fs.readFileSync(full,'utf8'))) {
    (baselineBroken.has(link) ? existingBroken : newBroken).push(link);
  }
}
assert.equal(newBroken.length,0, `New broken links: ${newBroken.join('\n')}`);
const locations = html => Array.from(html.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
const oldLocations = locations(baseline('sitemap.xml'));
const newLocations = locations(read('sitemap.xml'));
assert(oldLocations.every(url => newLocations.includes(url)), 'Existing sitemap URL removed');
for (const app of ['khmer_keyboard','pocket_soundboard','ocr_text_scanner','tilepaw','bhojpuri_birthday','assamese_birthday','maithili_birthday','vintage_christmas','usb_screen_mirroring','tv_remote','khmer_lunar_calendar']) for (const page of pages) assert.equal(newLocations.filter(url => url === `https://tripleedge-studio.vercel.app/${app}/${page}.html`).length, 1);
const introducedUrls = ['khmer_keyboard','pocket_soundboard','ocr_text_scanner','tilepaw','bhojpuri_birthday','assamese_birthday','maithili_birthday','vintage_christmas','usb_screen_mirroring','tv_remote','khmer_lunar_calendar'].flatMap(app => pages.map(page => `https://tripleedge-studio.vercel.app/${app}/${page}.html`)).filter(url => !oldLocations.includes(url)).length;
for (const page of ['index',...pages]) assert.equal(newLocations.filter(url => url === 'https://tripleedge-studio.vercel.app/battery_monitor/' + page + '.html').length, 1);
const introducedBatteryUrls = ['index',...pages].filter(page => !oldLocations.includes('https://tripleedge-studio.vercel.app/battery_monitor/' + page + '.html')).length;
const introducedGlobalUrls = ['https://tripleedge-studio.vercel.app/terms.html'].filter(url => !oldLocations.includes(url)).length;
for (const page of ['index',...pages]) assert.equal(newLocations.filter(url => url === 'https://tripleedge-studio.vercel.app/construction_calculator/' + page + '.html').length, 1);
const introducedConstructionUrls = ['index',...pages].filter(page => !oldLocations.includes('https://tripleedge-studio.vercel.app/construction_calculator/' + page + '.html')).length;
assert.equal(newLocations.length,oldLocations.length+introducedUrls+introducedGlobalUrls+introducedBatteryUrls+introducedConstructionUrls);
JSON.parse(read('site.webmanifest'));
console.log(`PASS: ${pages.length * 7} app documents have balanced markup, metadata, sibling navigation and exact template styles.`);
console.log(`PASS: checked local links/assets across ${files.length} HTML pages; no new broken links.`);
console.log(`PASS: ${preserved.length} other tracked files unchanged; existing homepage/legal markup and styles preserved.`);
console.log(`PASS: all ${oldLocations.length} baseline sitemap URLs retained; all required app URLs present exactly once; manifest parses.`);
if (existingBroken.length) console.warn(`PRE-EXISTING WARNINGS:\n${existingBroken.join('\n')}`);
console.log('PASS: Battery landing markup, publisher header/footer/styles, approved icon dimensions and unpublished catalog treatment.');
console.log('Static structural checks only: external services, deployment and full HTML conformance are not validated.');
