import fs from 'node:fs';
import path from 'node:path';

function getAllFiles(dir, ext = '.js') {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllFiles(filePath, ext));
    } else if (file.endsWith(ext)) {
      results.push(filePath);
    }
  }
  return results;
}

const files = getAllFiles('./src');
const importRegex = /import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]/g;
let errorCount = 0;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf-8');
  let match;
  while ((match = importRegex.exec(content)) !== null) {
    const namedImports = match[1].split(',').map(s => s.trim().split(/\s+as\s+/)[0].trim()).filter(Boolean);
    const relPath = match[2];
    const targetPath = path.resolve(path.dirname(file), relPath);
    if (!fs.existsSync(targetPath)) {
      console.log('❌ FILE NOT FOUND:', file, '->', relPath);
      errorCount++;
      continue;
    }
    const targetContent = fs.readFileSync(targetPath, 'utf-8');
    for (const imp of namedImports) {
      const hasExport = new RegExp('export\\s+(async\\s+)?(function|const|let|var|class)\\s+' + imp + '\\b').test(targetContent) ||
                        new RegExp('export\\s*\\{[^}]*\\b' + imp + '\\b[^}]*\\}').test(targetContent);
      if (!hasExport) {
        console.log(`❌ MISSING EXPORT: "${imp}" in ${targetPath} (imported by ${file})`);
        errorCount++;
      }
    }
  }
}

if (errorCount === 0) {
  console.log('✅ ALL NAMED IMPORTS VALID!');
} else {
  console.log(`⚠️ Total missing exports found: ${errorCount}`);
}
