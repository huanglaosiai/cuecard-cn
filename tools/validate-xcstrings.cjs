const fs = require('fs');
const files = [
  'cuecard-mobile/ios/CueCard/CueCard/Localizable.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCard/InfoPlist.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCardWidgets/Localizable.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCardWatch/Localizable.xcstrings',
];
const placeholders = value => value.match(/%%|%#@[A-Za-z0-9_]+@|%(?:\d+\$)?[@dDuUxXfFeEgGlLcCsSp]|\\\([^)]*\)/g) || [];
let failed = false;
for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  let active = 0, missing = 0, bad = 0, unchanged = 0;
  for (const [key, entry] of Object.entries(data.strings)) {
    if (entry.extractionState === 'stale' || entry.shouldTranslate === false) continue;
    const sourceUnit = entry.localizations?.en?.stringUnit;
    const source = sourceUnit?.value ?? key;
    const zh = entry.localizations?.['zh-Hans'];
    if (!zh) { missing++; continue; }
    active++;
    if (zh.stringUnit) {
      if (JSON.stringify(placeholders(source).sort()) !== JSON.stringify(placeholders(zh.stringUnit.value).sort())) {
        bad++;
        console.log(`placeholder mismatch: ${file} :: ${key}`);
      }
      if (source === zh.stringUnit.value) unchanged++;
    } else if (zh.variations?.plural) {
      const categories = Object.keys(entry.localizations?.en?.variations?.plural || {});
      const zhCategories = Object.keys(zh.variations.plural);
      if (JSON.stringify(categories) !== JSON.stringify(zhCategories)) {
        bad++;
        console.log(`plural category mismatch: ${file} :: ${key}`);
      }
      for (const category of categories) {
        const sourceValue = entry.localizations.en.variations.plural[category].stringUnit.value;
        const zhValue = zh.variations.plural[category].stringUnit.value;
        if (JSON.stringify(placeholders(sourceValue).sort()) !== JSON.stringify(placeholders(zhValue).sort())) {
          bad++;
          console.log(`plural placeholder mismatch: ${file} :: ${key} :: ${category}`);
        }
        if (sourceValue === zhValue) unchanged++;
      }
    } else {
      missing++;
    }
  }
  console.log(JSON.stringify({file, active, missing, bad, unchanged}));
  if (missing || bad) failed = true;
}
if (failed) process.exit(1);
