const fs = require('fs');
const path = require('path');
const translate = require('@iamtraction/google-translate');

const root = path.resolve(__dirname, '..');
const catalogs = [
  'cuecard-mobile/ios/CueCard/CueCard/Localizable.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCard/InfoPlist.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCardWidgets/Localizable.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCardWatch/Localizable.xcstrings',
];
const cachePath = path.join(root, 'tools', 'translation-cache.json');
const cache = fs.existsSync(cachePath) ? JSON.parse(fs.readFileSync(cachePath, 'utf8')) : {};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function sourceVariants(entry, key) {
  const en = entry.localizations?.en;
  if (en?.stringUnit?.value != null) return [{path: ['stringUnit', 'value'], value: en.stringUnit.value}];
  const plural = en?.variations?.plural;
  if (plural) return Object.entries(plural).map(([category, value]) => ({
    path: ['variations', 'plural', category, 'stringUnit', 'value'],
    value: value.stringUnit.value,
  }));
  if (entry.shouldTranslate === false || entry.extractionState === 'stale' || !key) return [];
  return [{path: ['stringUnit', 'value'], value: key}];
}

function protect(text) {
  const tokens = [];
  const protectedText = text.replace(/%%|%#@[A-Za-z0-9_]+@|%(?:\d+\$)?[@dDuUxXfFeEgGlLcCsSp]|\\\([^)]*\)/g, match => {
    const token = `CUECARDTOKEN${tokens.length}END`;
    tokens.push([token, match]);
    return token;
  });
  return {protectedText, tokens};
}

function restore(text, tokens) {
  let out = text;
  for (const [token, original] of tokens) out = out.split(token).join(original);
  return out;
}

async function machineTranslate(source) {
  if (!source.trim() || /^[\[\]{}()<>•·✓—–…+\-_/\\|=0-9 .,:;!?]+$/.test(source)) return source;
  const {protectedText, tokens} = protect(source);
  const key = `${protectedText}\u0000en\u0000zh-CN`;
  if (cache[key]) return restore(cache[key], tokens);
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const result = await translate(protectedText, {from: 'en', to: 'zh-CN'});
      const value = result.text.trim();
      cache[key] = value;
      return restore(value, tokens);
    } catch (error) {
      lastError = error;
      await sleep(800 * (attempt + 1));
    }
  }
  throw lastError;
}

async function runPool(tasks, concurrency) {
  let cursor = 0;
  const workers = Array.from({length: concurrency}, async () => {
    while (true) {
      const index = cursor++;
      if (index >= tasks.length) return;
      await tasks[index]();
      await sleep(120);
    }
  });
  await Promise.all(workers);
}

(async () => {
  const work = [];
  for (const relative of catalogs) {
    const file = path.join(root, relative);
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [key, entry] of Object.entries(data.strings)) {
      const variants = sourceVariants(entry, key);
      for (const variant of variants) {
        work.push({file, relative, data, key, entry, variant});
      }
    }
  }

  const unique = new Map();
  for (const item of work) if (!unique.has(item.variant.value)) unique.set(item.variant.value, item.variant.value);
  console.log(`Translating ${unique.size} unique strings for ${work.length} catalog values...`);
  const values = [...unique.keys()];
  await runPool(values.map(value => async () => {
    await machineTranslate(value);
    if ((values.indexOf(value) + 1) % 50 === 0) console.log(`Translated ${values.indexOf(value) + 1}/${values.length}`);
  }), 5);
  fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2) + '\n');

  const translated = new Map();
  for (const value of values) translated.set(value, await machineTranslate(value));
  for (const relative of catalogs) {
    const file = path.join(root, relative);
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [key, entry] of Object.entries(data.strings)) {
      const variants = sourceVariants(entry, key);
      if (!variants.length) continue;
      const zh = {};
      for (const variant of variants) {
        let target = zh;
        for (let i = 0; i < variant.path.length - 1; i++) target = target[variant.path[i]] ??= {};
        target[variant.path.at(-1)] = translated.get(variant.value);
      }
      data.strings[key].localizations ??= {};
      if (zh.stringUnit) data.strings[key].localizations['zh-Hans'] = {
        stringUnit: {state: 'translated', value: zh.stringUnit.value}
      };
      if (zh.variations) data.strings[key].localizations['zh-Hans'] = zh;
    }
    fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
    console.log(`Updated ${relative}`);
  }
})().catch(error => { console.error(error.stack || error); process.exit(1); });
