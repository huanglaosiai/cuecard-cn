const fs = require('fs');
const path = require('path');
const root = path.resolve('cuecard-mobile/ios/CueCard');
const keys = new Set();
for (const file of [
  'CueCard/Localizable.xcstrings', 'CueCard/InfoPlist.xcstrings',
  'CueCardWidgets/Localizable.xcstrings', 'CueCardWatch/Localizable.xcstrings'
]) {
  const data = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  Object.keys(data.strings).forEach(key => keys.add(key));
}
const missing = new Set();
function walk(dir) {
  for (const item of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full);
    else if (item.name.endsWith('.swift')) {
      const text = fs.readFileSync(full, 'utf8');
      const re = /(?:Text|Label|Button|navigationTitle|accessibilityLabel|String\s*\(\s*localized)\s*\(\s*"((?:\\.|[^"\\])*)"/g;
      let match;
      while ((match = re.exec(text))) {
        const value = match[1].replace(/\\"/g, '"');
        if (value && !value.includes('\\(') && !keys.has(value)) missing.add(`${path.relative(root, full)} :: ${value}`);
      }
    }
  }
}
walk(root);
for (const value of [...missing].sort()) console.log(value);
console.log(`Missing literal keys: ${missing.size}`);
